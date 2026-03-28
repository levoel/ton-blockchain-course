import { toNano } from '@ton/core';
import { NetworkProvider } from '@ton/blueprint';

// Deploy script for Counter contract
// Usage: npx blueprint run deployCounter --testnet
//
// This script deploys the compiled Counter contract to the TON testnet.
// Before running, ensure:
// 1. Contract is compiled: npx blueprint build
// 2. You have a testnet wallet with test TON
//    (get test TON from https://t.me/testgiver_ton_bot)

export async function run(provider: NetworkProvider) {
    // Blueprint auto-discovers compiled contracts
    // The Counter wrapper is generated during `npx blueprint build`

    // Example deployment pattern:
    //
    // import { Counter } from '../wrappers/Counter';
    //
    // const counter = provider.open(await Counter.fromInit());
    //
    // await counter.send(
    //     provider.sender(),
    //     { value: toNano('0.05') },
    //     { $$type: 'Deploy', queryId: 0n }
    // );
    //
    // await provider.waitForDeploy(counter.address);
    //
    // console.log('Counter deployed at:', counter.address);
    // console.log('Initial counter value:', await counter.getCounter());

    console.log('Deploy script ready.');
    console.log('Uncomment the deployment code after running: npx blueprint build');
}
