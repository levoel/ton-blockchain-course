import { toNano, beginCell } from '@ton/core';
import { NetworkProvider } from '@ton/blueprint';

// Deploy script for SampleJetton contract (Jetton 2.0)
// Usage: npx blueprint build && npx blueprint run deployJetton --testnet
//
// Before running, ensure:
// 1. Contract is compiled: npx blueprint build
// 2. You have a testnet wallet with test TON
//    (get test TON from https://t.me/testgiver_ton_bot)
//
// TEP-64 Metadata Format:
// The content cell uses off-chain metadata format (prefix 0x01)
// pointing to a JSON file with token name, symbol, description, and image.
// JSON schema: { name, description, symbol, decimals, image }
// See: https://github.com/ton-blockchain/TEPs/blob/master/text/0064-token-data-standard.md

import { SampleJetton } from '../wrappers/SampleJetton';

export async function run(provider: NetworkProvider) {
    // Build TEP-64 off-chain metadata cell
    // Points to a JSON file with token metadata (name, symbol, decimals, image)
    const content = beginCell()
        .storeUint(0x01, 8) // 0x01 = off-chain metadata prefix
        .storeStringTail('https://example.com/jetton.json')
        .endCell();

    const jetton = provider.open(
        await SampleJetton.fromInit(provider.sender().address!, content)
    );

    await jetton.send(
        provider.sender(),
        { value: toNano('0.1') },
        { $$type: 'Deploy', queryId: 0n }
    );

    await provider.waitForDeploy(jetton.address);

    console.log('SampleJetton deployed at:', jetton.address);
    console.log('Owner:', provider.sender().address);
    console.log('Total supply:', await jetton.getTotalSupply());
}
