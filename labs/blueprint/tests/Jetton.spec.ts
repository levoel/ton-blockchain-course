import { Blockchain, SandboxContract, TreasuryContract } from '@ton/sandbox';
import { toNano, beginCell } from '@ton/core';
import '@ton/test-utils';

// Jetton 2.0 test suite for Blueprint Sandbox
// To run: npx blueprint build && npx jest
//
// `npx blueprint build` generates the SampleJetton wrapper in ../wrappers/
// which is required for contract interaction in tests.

import { SampleJetton } from '../wrappers/SampleJetton';

describe('Jetton', () => {
    let blockchain: Blockchain;
    let deployer: SandboxContract<TreasuryContract>;
    let nonOwner: SandboxContract<TreasuryContract>;
    let jetton: SandboxContract<SampleJetton>;

    beforeEach(async () => {
        blockchain = await Blockchain.create();

        deployer = await blockchain.treasury('deployer');
        nonOwner = await blockchain.treasury('nonOwner');

        // Create TEP-64 off-chain metadata cell
        const content = beginCell()
            .storeUint(0x01, 8) // off-chain metadata prefix
            .storeStringTail('https://example.com/jetton.json')
            .endCell();

        // Deploy SampleJetton with deployer as owner
        const jettonContract = blockchain.openContract(
            await SampleJetton.fromInit(deployer.address, content)
        );

        const deployResult = await jettonContract.send(
            deployer.getSender(),
            { value: toNano('0.1') },
            { $$type: 'Deploy', queryId: 0n }
        );

        expect(deployResult.transactions).toHaveTransaction({
            from: deployer.address,
            to: jettonContract.address,
            deploy: true,
            success: true,
        });

        jetton = jettonContract;
    });

    it('should deploy jetton master', async () => {
        // After deployment, totalSupply should be 0
        const supply = await jetton.getTotalSupply();
        expect(supply).toBe(0n);

        // Owner should be the deployer
        const owner = await jetton.getOwner();
        expect(owner.toString()).toBe(deployer.address.toString());
    });

    it('should mint tokens to owner', async () => {
        // Send "Mint:100" message from owner
        const mintResult = await jetton.send(
            deployer.getSender(),
            { value: toNano('0.5') },
            'Mint:100'
        );

        // Should succeed
        expect(mintResult.transactions).toHaveTransaction({
            from: deployer.address,
            to: jetton.address,
            success: true,
        });

        // totalSupply should increase
        const supply = await jetton.getTotalSupply();
        expect(supply).toBeGreaterThan(0n);
    });

    it('should reject mint from non-owner', async () => {
        // Send "Mint:100" from non-owner -- should fail
        const mintResult = await jetton.send(
            nonOwner.getSender(),
            { value: toNano('0.5') },
            'Mint:100'
        );

        // Transaction should fail with "Not owner" error
        expect(mintResult.transactions).toHaveTransaction({
            from: nonOwner.address,
            to: jetton.address,
            success: false,
        });

        // totalSupply should remain 0
        const supply = await jetton.getTotalSupply();
        expect(supply).toBe(0n);
    });
});
