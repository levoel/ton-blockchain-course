// Counter - example Tact smart contract for Blueprint lab
// Demonstrates: state, receivers, get methods, bounced handler

import "@stdlib/deploy";

// Message struct for setting counter to specific value
message SetCounter {
    value: Int as uint32;
}

contract Counter with Deployable {
    // Contract state: single uint32 counter
    counter: Int as uint32;

    // Initialize counter to 0
    init() {
        self.counter = 0;
    }

    // Increment counter by 1
    receive("increment") {
        self.counter += 1;
    }

    // Decrement counter by 1 (minimum 0)
    receive("decrement") {
        require(self.counter > 0, "Counter cannot be negative");
        self.counter -= 1;
    }

    // Set counter to specific value
    receive(msg: SetCounter) {
        self.counter = msg.value;
    }

    // Handle bounced SetCounter messages
    bounced(msg: bounced<SetCounter>) {
        // Log bounce - in production, revert state or notify owner
    }

    // Get current counter value
    get fun counter(): Int {
        return self.counter;
    }
}
