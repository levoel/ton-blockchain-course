// Counter - example Tolk smart contract for Blueprint lab
// Demonstrates: entry point, state management, get methods
// Same logic as counter.tact but in Tolk syntax

// Operation codes
const OP_INCREMENT = 1;
const OP_DECREMENT = 2;
const OP_SET = 3;

// Load counter value from contract storage
// Storage layout: counter (uint32)
fun loadCounter(): int {
    val ds = getContractData().beginParse();
    return ds.loadUint(32);
}

// Save counter value to contract storage
fun saveCounter(value: int) {
    setContractData(
        beginCell()
            .storeUint(value, 32)
        .endCell()
    );
}

// Main entry point: handle internal messages
fun onInternalMessage(myBalance: int, msgValue: int, msgFull: cell, msgBody: slice) {
    // Empty message = simple TON transfer, nothing to do
    if (msgBody.isEndOfSlice()) {
        return;
    }

    // Parse message header for bounced flag
    val cs = msgFull.beginParse();
    val flags = cs.loadUint(4);

    // Ignore bounced messages
    if (flags & 1) {
        return;
    }

    // Parse operation code and query ID
    val op = msgBody.loadUint(32);
    val queryId = msgBody.loadUint(64);

    if (op == OP_INCREMENT) {
        val current = loadCounter();
        saveCounter(current + 1);
        return;
    }

    if (op == OP_DECREMENT) {
        val current = loadCounter();
        assert(current > 0, 400);  // Counter cannot be negative
        saveCounter(current - 1);
        return;
    }

    if (op == OP_SET) {
        val newValue = msgBody.loadUint(32);
        saveCounter(newValue);
        return;
    }

    throw 0xffff;  // Unknown operation
}

// Get method: current counter value
get fun counter(): int {
    return loadCounter();
}

// Get method: contract version
get fun version(): int {
    return 1;
}
