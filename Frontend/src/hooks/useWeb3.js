/**
 * CUSTOM HOOK: useWeb3
 * ====================
 * 
 * This hook manages all Web3 functionality including:
 * - Web3Auth connection (Google/Email login)
 * - MetaMask connection
 * - Smart contract interactions
 * - Network validation
 * 
 * WHAT IS A CUSTOM HOOK?
 * ----------------------
 * A custom hook is a reusable piece of React logic that can use other hooks.
 * We use "use" prefix by convention (useWeb3, useState, useEffect, etc.)
 * 
 * WHY SEPARATE WEB3 LOGIC INTO A HOOK?
 * -------------------------------------
 * - Clean separation of concerns
 * - Reusable across components
 * - Easier to test and maintain
 * - Keeps components focused on UI
 */

import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { initWeb3Auth, connectWeb3Auth, disconnectWeb3Auth, getUserInfo, getProvider, isConnected } from '../web3auth';
import counterABI from '../counterABI.json';

// Contract configuration
// Deployed to Sepolia testnet
const CONTRACT_ADDRESS = "0x0dA4FC504b4BE2a949eebE2a6AC357a934Fb6209";
const SEPOLIA_CHAIN_ID = "0xaa36a7"; // 11155111 in hex

/**
 * Connection types - Web3Auth or MetaMask
 */
export const ConnectionType = {
    NONE: 'none',
    WEB3AUTH: 'web3auth',
    METAMASK: 'metamask',
};

/**
 * Custom hook for all Web3 functionality
 */
export function useWeb3() {
    // ========================================================================
    // STATE
    // ========================================================================

    const [provider, setProvider] = useState(null);      // ethers.js provider
    const [signer, setSigner] = useState(null);          // ethers.js signer
    const [address, setAddress] = useState(null);        // User's wallet address
    const [balance, setBalance] = useState(null);        // ETH balance
    const [chainId, setChainId] = useState(null);        // Current network chain ID
    const [userInfo, setUserInfo] = useState(null);      // Web3Auth user info (email, name)
    const [connectionType, setConnectionType] = useState(ConnectionType.NONE);

    const [isLoading, setIsLoading] = useState(false);   // Loading state for connections
    const [error, setError] = useState(null);            // Error messages

    const [contract, setContract] = useState(null);      // Counter contract instance
    const [counter, setCounter] = useState(0);           // Current counter value
    const [txStatus, setTxStatus] = useState(null);      // Transaction status
    const [txHash, setTxHash] = useState(null);          // Transaction hash

    // ========================================================================
    // INITIALIZATION
    // ========================================================================

    /**
     * Initialize Web3Auth on component mount
     */
    useEffect(() => {
        const init = async () => {
            try {
                await initWeb3Auth();

                // Check if already connected
                if (isConnected()) {
                    const web3Provider = getProvider();
                    if (web3Provider) {
                        await setupProvider(web3Provider, ConnectionType.WEB3AUTH);
                    }
                }
            } catch (err) {
                console.error("Web3Auth init error:", err);
            }
        };

        init();
    }, []);

    // ========================================================================
    // PROVIDER SETUP
    // ========================================================================

    /**
     * Set up the ethers provider and signer from a web3 provider
     * 
     * PROVIDER VS SIGNER EXPLAINED:
     * - Provider: Read-only connection to blockchain (view transactions, balances)
     * - Signer: Can sign transactions (send ETH, call contract functions)
     * 
     * Think of it like:
     * - Provider = Your eyes (you can see the blockchain)
     * - Signer = Your hands (you can interact with the blockchain)
     */
    const setupProvider = async (web3Provider, connType) => {
        try {
            // Create ethers provider from web3 provider
            const ethersProvider = new ethers.BrowserProvider(web3Provider);
            setProvider(ethersProvider);

            // Get the signer (account that can sign transactions)
            const ethersSigner = await ethersProvider.getSigner();
            setSigner(ethersSigner);

            // Get user's wallet address
            const userAddress = await ethersSigner.getAddress();
            setAddress(userAddress);

            // Get network information
            const network = await ethersProvider.getNetwork();
            setChainId("0x" + network.chainId.toString(16));

            // Get ETH balance
            const userBalance = await ethersProvider.getBalance(userAddress);
            setBalance(ethers.formatEther(userBalance));

            // Set connection type
            setConnectionType(connType);

            // If Web3Auth, get user info
            if (connType === ConnectionType.WEB3AUTH) {
                const info = await getUserInfo();
                setUserInfo(info);
            }

            // Set up contract
            if (CONTRACT_ADDRESS !== "0x0000000000000000000000000000000000000000") {
                const counterContract = new ethers.Contract(
                    CONTRACT_ADDRESS,
                    counterABI,
                    ethersSigner
                );
                setContract(counterContract);

                // Get initial counter value
                await fetchCounter(counterContract);
            }

            return true;
        } catch (err) {
            console.error("Setup provider error:", err);
            setError(err.message);
            return false;
        }
    };

    // ========================================================================
    // WEB3AUTH CONNECTION
    // ========================================================================

    /**
     * Connect using Web3Auth (Google, Email, etc.)
     */
    const connectWithWeb3Auth = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const web3Provider = await connectWeb3Auth();

            if (web3Provider) {
                await setupProvider(web3Provider, ConnectionType.WEB3AUTH);
            }
        } catch (err) {
            console.error("Web3Auth connection error:", err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    // ========================================================================
    // METAMASK CONNECTION
    // ========================================================================

    /**
     * Check if MetaMask is installed
     */
    const isMetaMaskInstalled = () => {
        return typeof window !== 'undefined' && window.ethereum?.isMetaMask;
    };

    /**
     * Connect using MetaMask
     * 
     * METAMASK VS WEB3AUTH:
     * ---------------------
     * MetaMask:
     * - User must install browser extension
     * - User manages their own seed phrase
     * - More control for crypto-native users
     * - Widely supported across DApps
     * 
     * Web3Auth:
     * - No extension needed
     * - Login with Google/Email
     * - Better for mainstream users
     * - Wallet abstraction (hides complexity)
     */
    const connectWithMetaMask = async () => {
        setIsLoading(true);
        setError(null);

        try {
            if (!isMetaMaskInstalled()) {
                throw new Error("MetaMask is not installed. Please install it from metamask.io");
            }

            // Request account access
            await window.ethereum.request({ method: 'eth_requestAccounts' });

            // Check and switch to Sepolia if needed
            await switchToSepolia();

            // Set up provider
            await setupProvider(window.ethereum, ConnectionType.METAMASK);

            // Listen for account changes
            window.ethereum.on('accountsChanged', handleAccountsChanged);
            window.ethereum.on('chainChanged', handleChainChanged);

        } catch (err) {
            console.error("MetaMask connection error:", err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Switch to Sepolia network
     */
    const switchToSepolia = async () => {
        try {
            await window.ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: SEPOLIA_CHAIN_ID }],
            });
        } catch (switchError) {
            // If Sepolia not added, add it
            if (switchError.code === 4902) {
                await window.ethereum.request({
                    method: 'wallet_addEthereumChain',
                    params: [{
                        chainId: SEPOLIA_CHAIN_ID,
                        chainName: 'Sepolia Testnet',
                        nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
                        rpcUrls: ['https://rpc.sepolia.org'],
                        blockExplorerUrls: ['https://sepolia.etherscan.io'],
                    }],
                });
            } else {
                throw switchError;
            }
        }
    };

    /**
     * Handle MetaMask account changes
     */
    const handleAccountsChanged = (accounts) => {
        if (accounts.length === 0) {
            disconnect();
        } else {
            setAddress(accounts[0]);
        }
    };

    /**
     * Handle MetaMask chain changes
     */
    const handleChainChanged = (newChainId) => {
        setChainId(newChainId);
        // Reload to reset state
        window.location.reload();
    };

    // ========================================================================
    // DISCONNECT
    // ========================================================================

    /**
     * Disconnect wallet
     */
    const disconnect = async () => {
        try {
            if (connectionType === ConnectionType.WEB3AUTH) {
                await disconnectWeb3Auth();
            }

            // Remove MetaMask listeners
            if (window.ethereum) {
                window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
                window.ethereum.removeListener('chainChanged', handleChainChanged);
            }

            // Reset all state
            setProvider(null);
            setSigner(null);
            setAddress(null);
            setBalance(null);
            setChainId(null);
            setUserInfo(null);
            setConnectionType(ConnectionType.NONE);
            setContract(null);
            setCounter(0);
            setError(null);
        } catch (err) {
            console.error("Disconnect error:", err);
        }
    };

    // ========================================================================
    // CONTRACT INTERACTIONS
    // ========================================================================

    /**
     * Fetch the current counter value from the blockchain
     * This is a READ operation - FREE (no gas)
     */
    const fetchCounter = async (contractInstance = contract) => {
        if (!contractInstance) return;

        try {
            const value = await contractInstance.getCount();
            setCounter(Number(value));
        } catch (err) {
            console.error("Fetch counter error:", err);
        }
    };

    /**
     * Increment the counter
     * This is a WRITE operation - COSTS GAS
     * 
     * TRANSACTION FLOW:
     * 1. User clicks increment
     * 2. We call contract.increment()
     * 3. MetaMask/Web3Auth asks user to confirm
     * 4. Transaction is sent to blockchain
     * 5. We wait for it to be mined (confirmed)
     * 6. Counter value updates
     */
    const increment = async () => {
        if (!contract) {
            setError("Contract not connected. Please deploy the contract first.");
            return;
        }

        setTxStatus('pending');
        setTxHash(null);
        setError(null);

        try {
            // Send the transaction
            const tx = await contract.increment();
            setTxHash(tx.hash);

            // Wait for transaction to be mined
            await tx.wait();

            // Update counter value
            await fetchCounter();

            setTxStatus('success');
        } catch (err) {
            console.error("Increment error:", err);
            setTxStatus('error');

            // Handle common errors
            if (err.code === 'ACTION_REJECTED' || err.code === 4001) {
                setError("Transaction rejected by user");
            } else if (err.message?.includes('insufficient funds')) {
                setError("Insufficient ETH for gas. Get free Sepolia ETH from a faucet.");
            } else {
                setError(err.message || "Transaction failed");
            }
        }
    };

    /**
     * Decrement the counter
     */
    const decrement = async () => {
        if (!contract) {
            setError("Contract not connected. Please deploy the contract first.");
            return;
        }

        if (counter === 0) {
            setError("Counter cannot go below zero");
            return;
        }

        setTxStatus('pending');
        setTxHash(null);
        setError(null);

        try {
            const tx = await contract.decrement();
            setTxHash(tx.hash);

            await tx.wait();
            await fetchCounter();

            setTxStatus('success');
        } catch (err) {
            console.error("Decrement error:", err);
            setTxStatus('error');

            if (err.code === 'ACTION_REJECTED' || err.code === 4001) {
                setError("Transaction rejected by user");
            } else {
                setError(err.message || "Transaction failed");
            }
        }
    };

    /**
     * Clear transaction status
     */
    const clearTxStatus = useCallback(() => {
        setTxStatus(null);
        setTxHash(null);
        setError(null);
    }, []);

    // ========================================================================
    // UTILITY FUNCTIONS
    // ========================================================================

    /**
     * Shorten wallet address for display
     * 0x1234...5678
     */
    const shortenAddress = (addr) => {
        if (!addr) return '';
        return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
    };

    /**
     * Get network name from chain ID
     */
    const getNetworkName = () => {
        if (!chainId) return 'Unknown';

        const networks = {
            '0x1': 'Ethereum',
            '0xaa36a7': 'Sepolia',
            '0x89': 'Polygon',
            '0x13881': 'Mumbai',
        };

        return networks[chainId] || `Chain ${parseInt(chainId, 16)}`;
    };

    /**
     * Check if on correct network (Sepolia)
     */
    const isCorrectNetwork = chainId === SEPOLIA_CHAIN_ID;

    // ========================================================================
    // RETURN VALUES
    // ========================================================================

    return {
        // Connection state
        isConnected: connectionType !== ConnectionType.NONE,
        connectionType,
        isLoading,
        error,

        // Wallet info
        address,
        balance,
        chainId,
        userInfo,
        shortenAddress,
        getNetworkName,
        isCorrectNetwork,

        // Connection methods
        connectWithWeb3Auth,
        connectWithMetaMask,
        isMetaMaskInstalled,
        disconnect,
        switchToSepolia,

        // Contract state
        contract,
        counter,
        txStatus,
        txHash,

        // Contract methods
        increment,
        decrement,
        fetchCounter,
        clearTxStatus,
    };
}

export default useWeb3;
