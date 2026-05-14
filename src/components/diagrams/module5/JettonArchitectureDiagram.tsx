/** @jsxImportSource solid-js */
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
            <div style={{ 'font-weight': '600', 'margin-bottom': '4px' }}>Jetton Master</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>total_supply: 1000</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>{'metadata: {...}'}</div>
          </FlowNode>
        </FlowRow>

        <div style={{ 'text-align': 'center', 'font-size': '11px', color: 'rgba(255,255,255,0.4)' }}>
          deploys
        </div>
        <Arrow direction="down" />

        <FlowRow gap={12}>
          {[
            { name: 'Alice', balance: 500 },
            { name: 'Bob', balance: 300 },
            { name: 'Carol', balance: 200 },
          ].map((user) => (
            <FlowColumn gap={4}>
              <FlowNode variant="database" size="md">
                <div style={{ 'font-weight': '600', 'font-size': '12px' }}>Jetton Wallet {user.name}</div>
                <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace', 'margin-top': '4px' }}>balance: {user.balance}</div>
                <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>owner: {user.name}</div>
                <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>master: 0x..</div>
              </FlowNode>
              <div style={{ 'font-size': '10px', color: 'rgba(255,255,255,0.4)', 'text-align': 'center' }}>
                шардчейн {user.name}
              </div>
            </FlowColumn>
          ))}
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}
