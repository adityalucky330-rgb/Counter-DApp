/**
 * COUNTER CARD COMPONENT
 * ======================
 * 
 * The main interactive component showing:
 * - Current counter value (from blockchain)
 * - Increment/Decrement buttons
 * - Transaction status
 * - Loading states
 */

import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus, FiExternalLink, FiRefreshCw, FiAlertCircle } from 'react-icons/fi';

export function CounterCard({
    counter,
    onIncrement,
    onDecrement,
    txStatus,
    txHash,
    error,
    onClearStatus,
    isConnected,
    isCorrectNetwork,
    balance
}) {
    const isPending = txStatus === 'pending';
    const isDisabled = !isConnected || !isCorrectNetwork || isPending;

    // Animation for counter value changes
    const counterVariants = {
        initial: { scale: 1.2, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        exit: { scale: 0.8, opacity: 0 },
    };

    return (
        <section className="counter-section" id="counter">
            <motion.div
                className="counter-card glass-card glass-card-glow"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                {/* Header */}
                <div className="counter-header">
                    <div className="counter-label">On-Chain Counter</div>

                    {/* Animated Counter Value */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={counter}
                            className="counter-value"
                            variants={counterVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            {counter}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Controls */}
                <div className="counter-controls">
                    <motion.button
                        className="btn counter-btn counter-btn-decrement"
                        onClick={onDecrement}
                        disabled={isDisabled || counter === 0}
                        whileHover={{ scale: isDisabled ? 1 : 1.05 }}
                        whileTap={{ scale: isDisabled ? 1 : 0.95 }}
                    >
                        {isPending ? (
                            <span className="spinner" />
                        ) : (
                            <FiMinus />
                        )}
                    </motion.button>

                    <motion.button
                        className="btn counter-btn counter-btn-increment"
                        onClick={onIncrement}
                        disabled={isDisabled}
                        whileHover={{ scale: isDisabled ? 1 : 1.05 }}
                        whileTap={{ scale: isDisabled ? 1 : 0.95 }}
                    >
                        {isPending ? (
                            <span className="spinner" />
                        ) : (
                            <FiPlus />
                        )}
                    </motion.button>
                </div>

                {/* Status Messages */}
                <AnimatePresence mode="wait">
                    {/* Not Connected Warning */}
                    {!isConnected && (
                        <motion.div
                            className="tx-status tx-status-error"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <FiAlertCircle />
                            Please connect your wallet to interact
                        </motion.div>
                    )}

                    {/* Wrong Network Warning */}
                    {isConnected && !isCorrectNetwork && (
                        <motion.div
                            className="tx-status tx-status-error"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <FiAlertCircle />
                            Please switch to Sepolia network
                        </motion.div>
                    )}

                    {/* Pending Transaction */}
                    {txStatus === 'pending' && (
                        <motion.div
                            className="tx-status tx-status-pending"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FiRefreshCw className="spinner" style={{ animation: 'spin 1s linear infinite' }} />
                                <span>Transaction pending...</span>
                            </div>
                            {txHash && (
                                <a
                                    href={`https://sepolia.etherscan.io/tx/${txHash}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="tx-link"
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem' }}
                                >
                                    View on Etherscan <FiExternalLink size={12} />
                                </a>
                            )}
                        </motion.div>
                    )}

                    {/* Success */}
                    {txStatus === 'success' && (
                        <motion.div
                            className="tx-status tx-status-success"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                        >
                            <div>✅ Transaction confirmed!</div>
                            {txHash && (
                                <a
                                    href={`https://sepolia.etherscan.io/tx/${txHash}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="tx-link"
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem' }}
                                >
                                    View on Etherscan <FiExternalLink size={12} />
                                </a>
                            )}
                            <button
                                onClick={onClearStatus}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'inherit',
                                    cursor: 'pointer',
                                    textDecoration: 'underline',
                                    marginTop: '0.5rem',
                                    fontSize: '0.8rem'
                                }}
                            >
                                Dismiss
                            </button>
                        </motion.div>
                    )}

                    {/* Error */}
                    {txStatus === 'error' && error && (
                        <motion.div
                            className="tx-status tx-status-error"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                        >
                            <div>❌ {error}</div>
                            <button
                                onClick={onClearStatus}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'inherit',
                                    cursor: 'pointer',
                                    textDecoration: 'underline',
                                    marginTop: '0.5rem',
                                    fontSize: '0.8rem'
                                }}
                            >
                                Dismiss
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Balance Info */}
                {isConnected && balance && (
                    <motion.div
                        style={{
                            marginTop: '1.5rem',
                            fontSize: '0.8rem',
                            color: 'var(--text-muted)',
                            textAlign: 'center'
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        Balance: {parseFloat(balance).toFixed(4)} ETH
                    </motion.div>
                )}

                {/* Help Text */}
                <motion.p
                    style={{
                        marginTop: '1rem',
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        textAlign: 'center',
                        lineHeight: 1.6
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    Each button click sends a transaction to the Ethereum blockchain.
                    <br />
                    Transactions cost a small amount of ETH (gas fees).
                </motion.p>
            </motion.div>
        </section>
    );
}

export default CounterCard;
