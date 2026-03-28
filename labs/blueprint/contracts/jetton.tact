// SampleJetton - Jetton 2.0 master contract in Tact
//
// Jetton 2.0 (September 2025) uses shardchain co-location:
// each user's Jetton Wallet deploys in the owner's shardchain,
// enabling 3x faster transfers under load compared to Jetton v1.
//
// This contract uses @stdlib/jetton traits which implement:
// - TEP-74 standard (Jetton Standard)
// - TEP-89 standard (Discoverable Jetton Wallets)
// - Jetton 2.0 shard co-location
//
// Deploy with: npx blueprint run deployJetton --testnet

import "@stdlib/deploy";
import "@stdlib/jetton";

contract SampleJetton with Jetton, Deployable {
    // Total number of tokens minted (in nanojettons)
    totalSupply: Int as coins;

    // Owner address -- only owner can mint new tokens
    owner: Address;

    // TEP-64 metadata cell (on-chain or off-chain format)
    content: Cell;

    // Whether new tokens can be minted
    mintable: Bool;

    init(owner: Address, content: Cell) {
        self.totalSupply = 0;
        self.owner = owner;
        self.content = content;
        self.mintable = true;
    }

    // Mint 100 tokens to the owner
    // Only the contract owner can call this
    receive("Mint:100") {
        let ctx: Context = context();
        require(ctx.sender == self.owner, "Not owner");
        let msg = JettonMint{
            origin: ctx.sender,
            receiver: ctx.sender,
            amount: ton("100"),
            // Jetton 2.0: wallet deploys in owner's shard
        };
        self._mint(msg);
    }

    // Get method: return current owner address
    get fun owner(): Address {
        return self.owner;
    }
}
