/**
 * NAVBAR COMPONENT
 * ================
 * 
 * The navigation bar that appears at the top of the app.
 * Shows:
 * - App logo and name
 * - Network status (Sepolia)
 * - Connected wallet info
 * - Disconnect button
 */

import { motion } from 'framer-motion';
import { FiLogOut, FiUser, FiWifi } from 'react-icons/fi';

export function Navbar({
    isConnected,
    address,
    shortenAddress,
    getNetworkName,
    connectionType,
    userInfo,
    onDisconnect,
    isCorrectNetwork,
    onSwitchNetwork
}) {
    return (
        <motion.nav
            className="navbar"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            <div className="navbar-content">
                {/* Logo */}
                <a href="/" className="navbar-logo">
                    <div className="logo-icon">⚡</div>
                    <span>Counter DApp</span>
                </a>

                {/* Right side */}
                <div className="navbar-right">
                    {isConnected && (
                        <>
                            {/* Network Badge */}
                            <motion.div
                                className="network-badge"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <span
                                    className="network-dot"
                                    style={{
                                        background: isCorrectNetwork ? '#10b981' : '#ef4444'
                                    }}
                                />
                                <span>{getNetworkName()}</span>
                                {!isCorrectNetwork && (
                                    <button
                                        onClick={onSwitchNetwork}
                                        style={{
                                            background: 'none',
                                            border: 'none',
                                            color: '#f59e0b',
                                            cursor: 'pointer',
                                            fontSize: '0.7rem',
                                            textDecoration: 'underline'
                                        }}
                                    >
                                        Switch
                                    </button>
                                )}
                            </motion.div>

                            {/* Wallet Info */}
                            <motion.div
                                className="wallet-info"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                <div className="wallet-avatar">
                                    {userInfo?.profileImage ? (
                                        <img
                                            src={userInfo.profileImage}
                                            alt="Profile"
                                            style={{ width: '100%', height: '100%', borderRadius: '50%' }}
                                        />
                                    ) : (
                                        <FiUser style={{
                                            width: '100%',
                                            height: '100%',
                                            padding: '6px',
                                            color: 'white'
                                        }} />
                                    )}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                    {userInfo?.name && (
                                        <span style={{ fontSize: '0.7rem', color: '#a1a1aa' }}>
                                            {userInfo.name}
                                        </span>
                                    )}
                                    <span className="wallet-address">
                                        {shortenAddress(address)}
                                    </span>
                                </div>
                                <span style={{
                                    fontSize: '0.6rem',
                                    padding: '2px 6px',
                                    background: 'rgba(124, 58, 237, 0.2)',
                                    borderRadius: '4px',
                                    color: '#a78bfa'
                                }}>
                                    {connectionType === 'web3auth' ? 'Web3Auth' : 'MetaMask'}
                                </span>
                            </motion.div>

                            {/* Disconnect Button */}
                            <motion.button
                                className="btn btn-ghost btn-icon"
                                onClick={onDisconnect}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                title="Disconnect"
                            >
                                <FiLogOut />
                            </motion.button>
                        </>
                    )}
                </div>
            </div>
        </motion.nav>
    );
}

export default Navbar;
