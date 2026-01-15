/**
 * COUNTER DAPP - MAIN APPLICATION
 * ================================
 * 
 * This is the root component that orchestrates the entire app.
 * It combines:
 * - Animated background
 * - Navbar with wallet status
 * - Hero landing section
 * - Counter interaction card
 * - Login modal
 * 
 * The app uses the useWeb3 hook for all blockchain interactions.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useWeb3 } from './hooks/useWeb3';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CounterCard } from './components/CounterCard';
import { LoginModal } from './components/LoginModal';

function App() {
    // ========================================================================
    // WEB3 HOOK
    // ========================================================================

    const {
        // Connection state
        isConnected,
        connectionType,
        isLoading,
        error,

        // Wallet info
        address,
        balance,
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
        counter,
        txStatus,
        txHash,

        // Contract methods
        increment,
        decrement,
        clearTxStatus,
    } = useWeb3();

    // ========================================================================
    // LOCAL STATE
    // ========================================================================

    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    // ========================================================================
    // HANDLERS
    // ========================================================================

    const handleOpenLogin = () => {
        setIsLoginModalOpen(true);
    };

    const handleCloseLogin = () => {
        setIsLoginModalOpen(false);
    };

    const handleConnectWeb3Auth = async () => {
        await connectWithWeb3Auth();
        setIsLoginModalOpen(false);
    };

    const handleConnectMetaMask = async () => {
        await connectWithMetaMask();
        setIsLoginModalOpen(false);
    };

    // ========================================================================
    // RENDER
    // ========================================================================

    return (
        <div className="app">
            {/* Animated Background */}
            <div className="app-background">
                <div className="gradient-orb gradient-orb-1" />
                <div className="gradient-orb gradient-orb-2" />
                <div className="gradient-orb gradient-orb-3" />
                <div className="grid-pattern" />
            </div>

            {/* Navigation */}
            <Navbar
                isConnected={isConnected}
                address={address}
                shortenAddress={shortenAddress}
                getNetworkName={getNetworkName}
                connectionType={connectionType}
                userInfo={userInfo}
                onDisconnect={disconnect}
                isCorrectNetwork={isCorrectNetwork}
                onSwitchNetwork={switchToSepolia}
            />

            {/* Main Content */}
            <main>
                {/* Hero Section */}
                <Hero
                    onConnectClick={handleOpenLogin}
                    isConnected={isConnected}
                />

                {/* Counter Section - Only show when connected */}
                {isConnected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <CounterCard
                            counter={counter}
                            onIncrement={increment}
                            onDecrement={decrement}
                            txStatus={txStatus}
                            txHash={txHash}
                            error={error}
                            onClearStatus={clearTxStatus}
                            isConnected={isConnected}
                            isCorrectNetwork={isCorrectNetwork}
                            balance={balance}
                        />
                    </motion.div>
                )}
            </main>

            {/* Login Modal */}
            <LoginModal
                isOpen={isLoginModalOpen}
                onClose={handleCloseLogin}
                onConnectWeb3Auth={handleConnectWeb3Auth}
                onConnectMetaMask={handleConnectMetaMask}
                isMetaMaskInstalled={isMetaMaskInstalled()}
                isLoading={isLoading}
                error={error}
            />

            {/* Footer */}
            <footer style={{
                textAlign: 'center',
                padding: '2rem',
                color: 'var(--text-muted)',
                fontSize: '0.75rem',
            }}>
                <p>
                    Built with ❤️ using React, Hardhat, Web3Auth & ethers.js
                </p>
                <p style={{ marginTop: '0.5rem' }}>
                    Deployed on Sepolia Testnet
                </p>
            </footer>
        </div>
    );
}

export default App;
