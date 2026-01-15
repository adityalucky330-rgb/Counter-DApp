/**
 * HERO COMPONENT
 * ==============
 * 
 * The landing section that users see first.
 * Features:
 * - Animated headline
 * - Gradient text effects
 * - Call-to-action button
 * - Stats section
 * - Parallax-ready structure
 */

import { motion } from 'framer-motion';
import { FiArrowRight, FiZap, FiShield, FiGlobe } from 'react-icons/fi';

export function Hero({ onConnectClick, isConnected }) {
    // Animation variants for staggered children
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1],
            },
        },
    };

    const features = [
        { icon: <FiZap />, label: 'Instant Transactions' },
        { icon: <FiShield />, label: 'Fully Decentralized' },
        { icon: <FiGlobe />, label: 'On-Chain State' },
    ];

    return (
        <section className="hero">
            <motion.div
                className="hero-content"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Badge */}
                <motion.div className="hero-badge" variants={itemVariants}>
                    <span className="hero-badge-dot" />
                    <span>Live on Sepolia Testnet</span>
                </motion.div>

                {/* Main Heading */}
                <motion.h1 className="hero-title" variants={itemVariants}>
                    The Future of
                    <br />
                    <span className="hero-title-gradient">Decentralized Counting</span>
                </motion.h1>

                {/* Description */}
                <motion.p className="hero-description" variants={itemVariants}>
                    Experience Web3 with our production-grade Counter DApp.
                    Connect with Google, Email, or MetaMask and interact with
                    the Ethereum blockchain in seconds.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div className="hero-buttons" variants={itemVariants}>
                    {!isConnected ? (
                        <motion.button
                            className="btn btn-primary btn-lg"
                            onClick={onConnectClick}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Connect Wallet
                            <FiArrowRight />
                        </motion.button>
                    ) : (
                        <motion.a
                            href="#counter"
                            className="btn btn-primary btn-lg"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            style={{ textDecoration: 'none' }}
                        >
                            Go to Counter
                            <FiArrowRight />
                        </motion.a>
                    )}

                    <motion.a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-lg"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        style={{ textDecoration: 'none' }}
                    >
                        View on GitHub
                    </motion.a>
                </motion.div>

                {/* Features */}
                <motion.div
                    className="hero-stats"
                    variants={itemVariants}
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            className="hero-stat"
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="hero-stat-value" style={{ fontSize: '1.5rem' }}>
                                {feature.icon}
                            </div>
                            <div className="hero-stat-label">{feature.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            {isConnected && (
                <motion.div
                    style={{
                        position: 'absolute',
                        bottom: '2rem',
                        left: '50%',
                        transform: 'translateX(-50%)',
                    }}
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <a
                        href="#counter"
                        style={{
                            color: 'var(--text-muted)',
                            textDecoration: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.75rem'
                        }}
                    >
                        <span>Scroll to Counter</span>
                        <span style={{ fontSize: '1.5rem' }}>↓</span>
                    </a>
                </motion.div>
            )}
        </section>
    );
}

export default Hero;
