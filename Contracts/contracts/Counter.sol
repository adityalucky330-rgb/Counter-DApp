// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title Counter
 * @author Web3 Counter DApp
 * @notice A simple counter contract demonstrating core Solidity concepts
 * @dev This contract is designed for learning purposes with detailed comments
 * 
 * ============================================================================
 * BEGINNER'S GUIDE TO THIS CONTRACT
 * ============================================================================
 * 
 * What is a Smart Contract?
 * -------------------------
 * A smart contract is code that lives on the blockchain. Once deployed,
 * it cannot be changed (immutable). Anyone can interact with it, and all
 * interactions are recorded permanently on the blockchain.
 * 
 * What is Solidity?
 * -----------------
 * Solidity is the programming language used to write Ethereum smart contracts.
 * It's similar to JavaScript but with some key differences for blockchain use.
 * 
 * Gas Fees Explained
 * ------------------
 * Every operation on Ethereum costs "gas" - a fee paid to miners/validators.
 * - Reading data (view functions) = FREE (no gas)
 * - Writing data (state changes) = COSTS GAS
 * - More complex operations = More gas
 * 
 * ============================================================================
 */

contract Counter {
    // ========================================================================
    // STATE VARIABLES
    // ========================================================================
    
    /**
     * @notice The current counter value stored on the blockchain
     * @dev State variables are stored permanently on the blockchain
     * 
     * STATE VARIABLE EXPLAINED:
     * - `uint256` = Unsigned integer (only positive numbers, 0 to 2^256-1)
     * - `public` = Solidity auto-generates a getter function for this
     * - This value persists between function calls and transactions
     * - Changing this value costs gas because it modifies blockchain state
     */
    uint256 public counter;

    // ========================================================================
    // EVENTS
    // ========================================================================
    
    /**
     * @notice Emitted when the counter is incremented
     * @param user The address that triggered the increment
     * @param newValue The new counter value after incrementing
     * 
     * EVENTS EXPLAINED:
     * - Events are logs stored on the blockchain
     * - They're MUCH cheaper than storage (good for historical data)
     * - Frontend apps can "listen" for events to update UI
     * - Events are NOT readable by smart contracts, only external apps
     * - `indexed` parameters can be filtered/searched efficiently
     */
    event CounterIncremented(address indexed user, uint256 newValue);
    
    /**
     * @notice Emitted when the counter is decremented
     * @param user The address that triggered the decrement
     * @param newValue The new counter value after decrementing
     */
    event CounterDecremented(address indexed user, uint256 newValue);

    // ========================================================================
    // CONSTRUCTOR
    // ========================================================================
    
    /**
     * @notice Initializes the counter to 0 when deployed
     * @dev Constructor runs ONCE when the contract is deployed
     * 
     * CONSTRUCTOR EXPLAINED:
     * - Runs only once during contract deployment
     * - Used to set initial state
     * - Cannot be called again after deployment
     */
    constructor() {
        counter = 0; // Start counter at 0
    }

    // ========================================================================
    // MAIN FUNCTIONS
    // ========================================================================

    /**
     * @notice Increases the counter by 1
     * @dev This function modifies state, so it costs gas to call
     * 
     * FUNCTION BREAKDOWN:
     * - `external` = Can only be called from outside the contract
     *   (Use `external` instead of `public` when function isn't called internally - saves gas)
     * - No `view` or `pure` = This function MODIFIES state (costs gas)
     * 
     * MSG.SENDER EXPLAINED:
     * - `msg.sender` is a global variable in Solidity
     * - It contains the address that called this function
     * - If Alice calls increment(), msg.sender = Alice's address
     * - This is how we know WHO is interacting with the contract
     */
    function increment() external {
        // Increase counter by 1
        // Using unchecked because overflow is practically impossible with uint256
        unchecked {
            counter += 1;
        }
        
        // Emit event so frontend can react to changes
        // Events are the primary way smart contracts communicate with frontends
        emit CounterIncremented(msg.sender, counter);
    }

    /**
     * @notice Decreases the counter by 1
     * @dev Includes a check to prevent underflow (going below 0)
     * 
     * REQUIRE EXPLAINED:
     * - `require(condition, "error message")` checks a condition
     * - If condition is FALSE, the transaction REVERTS
     * - Revert = transaction fails, all changes are undone
     * - Gas spent up to that point is still consumed
     * - The error message helps users understand what went wrong
     */
    function decrement() external {
        // Prevent underflow - counter can't go below 0
        require(counter > 0, "Counter: cannot go below zero");
        
        // Decrease counter by 1
        unchecked {
            counter -= 1;
        }
        
        // Emit event for frontend tracking
        emit CounterDecremented(msg.sender, counter);
    }

    /**
     * @notice Returns the current counter value
     * @return The current value of the counter
     * @dev This is a view function - FREE to call (no gas when called externally)
     * 
     * VIEW FUNCTION EXPLAINED:
     * - `view` = This function only READS data, doesn't modify it
     * - View functions are FREE when called from outside (no transaction needed)
     * - They still cost gas if called from another function that modifies state
     * 
     * Note: Since `counter` is public, Solidity auto-generates a getter.
     * So `contract.counter()` and `contract.getCount()` do the same thing.
     * We include this function explicitly for clarity and interface completeness.
     */
    function getCount() external view returns (uint256) {
        return counter;
    }

    /**
     * @notice Resets the counter to 0
     * @dev Useful for testing or starting over
     */
    function reset() external {
        counter = 0;
        // We could emit an event here too, but keeping it simple
    }
}
