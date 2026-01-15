/**
 * WEB3AUTH CONFIGURATION
 * ======================
 * 
 * WHAT IS WEB3AUTH?
 * -----------------
 * Web3Auth is a "wallet abstraction" solution that lets users log in to Web3 apps
 * using familiar methods like Google, Email, or social logins - WITHOUT needing
 * to install MetaMask or understand seed phrases.
 * 
 * HOW IT WORKS:
 * -------------
 * 1. User clicks "Login with Google"
 * 2. Web3Auth authenticates with Google
 * 3. Behind the scenes, Web3Auth creates a crypto wallet for the user
 * 4. The wallet's private key is split into pieces (MPC technology)
 * 5. User can now interact with blockchain - no MetaMask needed!
 * 
 * WALLET ABSTRACTION EXPLAINED:
 * -----------------------------
 * "Wallet abstraction" means hiding the complexity of crypto wallets from users.
 * Instead of:
 *   - Installing MetaMask
 *   - Writing down a 12-word seed phrase
 *   - Understanding public/private keys
 * 
 * Users just see:
 *   - "Login with Google" (something they already know!)
 * 
 * WHY USE WEB3AUTH?
 * -----------------
 * - Better UX for mainstream users
 * - No wallet installation required
 * - Familiar login experience
 * - Still fully decentralized (user controls their wallet)
 * 
 * PROVIDER VS SIGNER:
 * -------------------
 * - Provider: Connection to the blockchain (read data, check balances)
 * - Signer: Has private key, can SIGN transactions (send money, call functions)
 * 
 * Web3Auth gives us both - a provider connected to Ethereum and a signer
 * derived from the user's social login.
 */

import { Web3Auth } from "@web3auth/modal";
import { CHAIN_NAMESPACES, WEB3AUTH_NETWORK } from "@web3auth/base";
import { EthereumPrivateKeyProvider } from "@web3auth/ethereum-provider";

// Sepolia testnet chain configuration
const chainConfig = {
    chainNamespace: CHAIN_NAMESPACES.EIP155,
    chainId: "0xaa36a7", // Sepolia chain ID (11155111 in hex)
    rpcTarget: "https://rpc.sepolia.org",
    displayName: "Sepolia Testnet",
    blockExplorerUrl: "https://sepolia.etherscan.io",
    ticker: "ETH",
    tickerName: "Ethereum",
};

// Initialize the Ethereum private key provider
const privateKeyProvider = new EthereumPrivateKeyProvider({
    config: { chainConfig },
});

/**
 * Web3Auth instance configuration
 * 
 * NOTE FOR PRODUCTION:
 * - Get your own Client ID from https://dashboard.web3auth.io
 * - The demo Client ID works for testing but has rate limits
 */
const web3auth = new Web3Auth({
    // Client ID from Web3Auth Dashboard
    // Your personal Web3Auth Client ID
    clientId: "BNCMfhlX2QsebLsDAAm9vbWtgdxdc8m6OT0sA0LdFL5-3BB3V5W9kJylomHgKixrE0wIveKp9VZnTpa99bm577o",

    // Use 'sapphire_devnet' for testing, 'sapphire_mainnet' for production
    web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_MAINNET,

    // The chain configuration
    privateKeyProvider,

    // UI configuration
    uiConfig: {
        appName: "Counter DApp",
        mode: "dark",
        loginMethodsOrder: ["google", "email_passwordless"],
        logoLight: "https://web3auth.io/images/web3authlog.png",
        logoDark: "https://web3auth.io/images/web3authlogodark.png",
        defaultLanguage: "en",
        theme: {
            primary: "#7c3aed",
        },
    },
});

/**
 * Initialize Web3Auth
 * Must be called before any other Web3Auth operations
 */
export async function initWeb3Auth() {
    try {
        await web3auth.initModal();
        return web3auth;
    } catch (error) {
        console.error("Failed to initialize Web3Auth:", error);
        throw error;
    }
}

/**
 * Connect using Web3Auth modal
 * Opens the Web3Auth modal with Google/Email options
 */
export async function connectWeb3Auth() {
    try {
        const provider = await web3auth.connect();
        return provider;
    } catch (error) {
        console.error("Failed to connect with Web3Auth:", error);
        throw error;
    }
}

/**
 * Disconnect from Web3Auth
 */
export async function disconnectWeb3Auth() {
    try {
        await web3auth.logout();
    } catch (error) {
        console.error("Failed to disconnect Web3Auth:", error);
        throw error;
    }
}

/**
 * Get user info from Web3Auth
 * Returns email, name, profile picture if available
 */
export async function getUserInfo() {
    try {
        const user = await web3auth.getUserInfo();
        return user;
    } catch (error) {
        console.error("Failed to get user info:", error);
        return null;
    }
}

/**
 * Check if user is connected
 */
export function isConnected() {
    return web3auth.connected;
}

/**
 * Get the Web3Auth provider
 */
export function getProvider() {
    return web3auth.provider;
}

export { web3auth };
export default web3auth;
