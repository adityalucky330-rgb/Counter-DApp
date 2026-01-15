require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

/**
 * HARDHAT CONFIGURATION
 * =====================
 * 
 * This file configures Hardhat - the development environment for Ethereum.
 * 
 * WHAT IS HARDHAT?
 * ----------------
 * Hardhat is a development tool that helps you:
 * - Compile Solidity contracts
 * - Test contracts locally
 * - Deploy contracts to any network
 * - Debug transactions
 * 
 * NETWORKS EXPLAINED:
 * -------------------
 * - localhost: A local blockchain for testing (run with `npx hardhat node`)
 * - sepolia: Ethereum's main testnet (free test ETH, no real value)
 * - mainnet: The real Ethereum network (real money!)
 */

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  // Solidity compiler version - must match pragma in your contracts
  solidity: {
    version: "0.8.19",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200, // Optimize for how many times the contract will be run
      },
    },
  },

  // Network configurations
  networks: {
    // Local development network
    // Start with: npx hardhat node
    localhost: {
      url: "http://127.0.0.1:8545",
    },

    // Sepolia Testnet (recommended for testing)
    // Get free ETH from: https://sepoliafaucet.com or https://faucets.chain.link
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "https://rpc.sepolia.org",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      chainId: 11155111,
    },
  },

  // Paths for compiled artifacts
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
};
