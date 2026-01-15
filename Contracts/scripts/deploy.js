const hre = require("hardhat");

/**
 * DEPLOYMENT SCRIPT
 * =================
 * 
 * This script deploys the Counter contract to the blockchain.
 * 
 * HOW TO USE:
 * -----------
 * 1. Local: npx hardhat run scripts/deploy.js --network localhost
 * 2. Sepolia: npx hardhat run scripts/deploy.js --network sepolia
 * 
 * WHAT HAPPENS DURING DEPLOYMENT:
 * --------------------------------
 * 1. Contract code is compiled to bytecode
 * 2. A transaction is created with the bytecode
 * 3. Transaction is sent to the network
 * 4. Miners/validators include it in a block
 * 5. Contract gets a unique address on the blockchain
 * 6. Constructor runs once to initialize the contract
 */

async function main() {
    console.log("🚀 Starting Counter Contract Deployment...\n");

    // Get the deployer's wallet
    const [deployer] = await hre.ethers.getSigners();
    console.log("📍 Deploying with account:", deployer.address);

    // Check deployer's balance
    const balance = await hre.ethers.provider.getBalance(deployer.address);
    console.log("💰 Account balance:", hre.ethers.formatEther(balance), "ETH\n");

    // Get the contract factory
    // A "factory" in ethers.js is an abstraction for deploying contracts
    const Counter = await hre.ethers.getContractFactory("Counter");

    console.log("📄 Deploying Counter contract...");

    // Deploy the contract
    // This sends a transaction to the network
    const counter = await Counter.deploy();

    // Wait for deployment to complete
    // This waits for the transaction to be mined
    await counter.waitForDeployment();

    // Get the deployed contract address
    const contractAddress = await counter.getAddress();

    console.log("\n✅ Counter contract deployed successfully!");
    console.log("📍 Contract Address:", contractAddress);
    console.log("\n" + "=".repeat(60));
    console.log("IMPORTANT: Save this address! You'll need it for the frontend.");
    console.log("=".repeat(60));

    // Verify initial counter value
    const initialCount = await counter.getCount();
    console.log("\n📊 Initial counter value:", initialCount.toString());

    // Log explorer link for Sepolia
    const network = await hre.ethers.provider.getNetwork();
    if (network.chainId === 11155111n) {
        console.log("\n🔗 View on Etherscan:");
        console.log(`   https://sepolia.etherscan.io/address/${contractAddress}`);
    }

    console.log("\n🎉 Deployment complete!\n");
}

// Execute the deployment
main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("❌ Deployment failed:", error);
        process.exit(1);
    });
