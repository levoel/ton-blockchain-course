/**
 * JettonArchitectureDiagram - Jetton 2.0 multi-contract architecture
 *
 * Shows Jetton Master deploying per-user Jetton Wallets across shardchains.
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function JettonArchitectureDiagram() {
  return (
    <DiagramContainer title="Jetton 2.0 (TON) — МНОГО контрактов" color="emerald">
      <FlowColumn gap={16}>
        <FlowRow>
          <FlowNode variant="cluster" size="lg">
            <div style={{ fontWeight: 600, marginBottom: 4 }}>Jetton Master</div>
            <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>total_supply: 1000</div>
            <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>{'metadata: {...}'}</div>
          </FlowNode>
        </FlowRow>

        <div style={{ textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
          deploys
        </div>
        <Arrow direction="down" />

        <FlowRow gap={12}>
          {[
            { name: 'Alice', balance: 500 },
            { name: 'Bob', balance: 300 },
            { name: 'Carol', balance: 200 },
          ].map((user) => (
            <FlowColumn key={user.name} gap={4}>
              <FlowNode variant="database" size="md">
                <div style={{ fontWeight: 600, fontSize: 12 }}>Jetton Wallet {user.name}</div>
                <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace', marginTop: 4 }}>balance: {user.balance}</div>
                <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>owner: {user.name}</div>
                <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>master: 0x..</div>
              </FlowNode>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>
                шардчейн {user.name}
              </div>
            </FlowColumn>
          ))}
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}
