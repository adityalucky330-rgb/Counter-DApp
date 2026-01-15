/**
 * LOGIN MODAL COMPONENT
 * =====================
 * 
 * Modal for wallet connection with options:
 * - Web3Auth (Google, Email)
 * - MetaMask
 * 
 * Includes educational tooltips about each option.
 */

import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMail, FiAlertTriangle } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

// MetaMask Fox SVG
const MetaMaskIcon = () => (
    <svg viewBox="0 0 40 40" width="24" height="24">
        <path d="M37.5 20c0 9.665-7.835 17.5-17.5 17.5S2.5 29.665 2.5 20 10.335 2.5 20 2.5 37.5 10.335 37.5 20z" fill="#f6851b" />
        <path d="M32.5 15l-9-3.5-3.5 1-3.5-1-9 3.5 2 7 1.5 5.5 3-1.5 2.5 2 1.5-1 2 1 1.5 1 2.5-2 3 1.5 1.5-5.5z" fill="#e4761b" />
        <path d="M20 13.5l3.5-1 9 3.5-2 2-4.5-1.5-3-1-3 1-4.5 1.5-2-2 9-3.5z" fill="#763d16" />
    </svg>
);

export function LoginModal({
    isOpen,
    onClose,
    onConnectWeb3Auth,
    onConnectMetaMask,
    isMetaMaskInstalled,
    isLoading,
    error
}) {
    // Animation variants
    const overlayVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
    };

    const modalVariants = {
        hidden: {
            opacity: 0,
            scale: 0.9,
            y: 20
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 25,
            },
        },
        exit: {
            opacity: 0,
            scale: 0.9,
            y: 20,
        },
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="modal-overlay"
                    variants={overlayVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    onClick={onClose}
                >
                    <motion.div
                        className="login-modal glass-card"
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={(e) => e.stopPropagation()}
                        style={{ position: 'relative' }}
                    >
                        {/* Close Button */}
                        <button className="modal-close" onClick={onClose}>
                            <FiX size={20} />
                        </button>

                        {/* Header */}
                        <div className="modal-header">
                            <h2 className="modal-title">Connect Wallet</h2>
                            <p className="modal-subtitle">
                                Choose how you want to connect to the blockchain
                            </p>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <motion.div
                                className="tx-status tx-status-error"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{ marginBottom: '1rem' }}
                            >
                                <FiAlertTriangle style={{ marginRight: '0.5rem' }} />
                                {error}
                            </motion.div>
                        )}

                        {/* Login Options */}
                        <div className="login-options">
                            {/* Web3Auth Section */}
                            <div style={{ marginBottom: '0.5rem' }}>
                                <p style={{
                                    fontSize: '0.7rem',
                                    color: 'var(--text-muted)',
                                    marginBottom: '0.5rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    🔐 Passwordless Login (Recommended)
                                </p>
                            </div>

                            {/* Google Login */}
                            <motion.button
                                className="login-btn"
                                onClick={onConnectWeb3Auth}
                                disabled={isLoading}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                {isLoading ? (
                                    <span className="spinner" />
                                ) : (
                                    <FcGoogle size={24} className="login-btn-icon" />
                                )}
                                <span>Continue with Google</span>
                            </motion.button>

                            {/* Email Login - same handler, Web3Auth modal handles it */}
                            <motion.button
                                className="login-btn"
                                onClick={onConnectWeb3Auth}
                                disabled={isLoading}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                {isLoading ? (
                                    <span className="spinner" />
                                ) : (
                                    <FiMail size={24} className="login-btn-icon" style={{ color: '#7c3aed' }} />
                                )}
                                <span>Continue with Email</span>
                            </motion.button>

                            {/* Divider */}
                            <div className="login-divider">
                                <span>or connect with wallet</span>
                            </div>

                            {/* MetaMask */}
                            <motion.button
                                className="login-btn"
                                onClick={onConnectMetaMask}
                                disabled={isLoading}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                style={{
                                    opacity: isMetaMaskInstalled ? 1 : 0.5,
                                }}
                            >
                                {isLoading ? (
                                    <span className="spinner" />
                                ) : (
                                    <MetaMaskIcon />
                                )}
                                <span>
                                    {isMetaMaskInstalled
                                        ? 'Connect MetaMask'
                                        : 'MetaMask not installed'}
                                </span>
                            </motion.button>

                            {!isMetaMaskInstalled && (
                                <a
                                    href="https://metamask.io/download/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        fontSize: '0.75rem',
                                        color: 'var(--accent-secondary)',
                                        textAlign: 'center',
                                        display: 'block',
                                        marginTop: '-0.5rem'
                                    }}
                                >
                                    Install MetaMask →
                                </a>
                            )}
                        </div>

                        {/* Info Box */}
                        <motion.div
                            style={{
                                marginTop: '1.5rem',
                                padding: '1rem',
                                background: 'rgba(124, 58, 237, 0.1)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid rgba(124, 58, 237, 0.2)',
                            }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                <strong>🎓 New to Web3?</strong>
                            </p>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                                <strong>Web3Auth</strong> creates a wallet for you automatically using your Google/Email -
                                no setup needed!
                                <br /><br />
                                <strong>MetaMask</strong> is a browser extension wallet for crypto-native users
                                who want full control.
                            </p>
                        </motion.div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default LoginModal;
