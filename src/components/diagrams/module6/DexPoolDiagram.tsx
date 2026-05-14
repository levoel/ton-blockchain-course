/** @jsxImportSource solid-js */
/**
 * DexPoolDiagram - DEX pool architecture with Jetton wallets
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function DexPoolDiagram() {
  return (
    <DiagramContainer title="Swap через DEX Pool" color="blue">
      <FlowRow gap={16} align="start">
        <FlowColumn gap={8}>
          <FlowNode variant="app" size="md">
            <div style={{ 'font-weight': '600' }}>Пользователь</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>TON Wallet v5</div>
          </FlowNode>
        </FlowColumn>

        <FlowColumn gap={8}>
          <FlowRow gap={8}>
            <Arrow direction="right" label="msg" />
            <FlowNode variant="database" size="sm">
              <div style={{ 'font-weight': '600', 'font-size': '11px' }}>Jetton Wallet USDT</div>
              <div style={{ 'font-size': '10px', opacity: '0.7' }}>(у Pool)</div>
            </FlowNode>
          </FlowRow>
          <FlowRow gap={8}>
            <Arrow direction="right" label="msg" />
            <FlowNode variant="database" size="sm">
              <div style={{ 'font-weight': '600', 'font-size': '11px' }}>Jetton Wallet TON</div>
              <div style={{ 'font-size': '10px', opacity: '0.7' }}>(у Pool)</div>
            </FlowNode>
          </FlowRow>
        </FlowColumn>

        <FlowColumn gap={8}>
          <FlowNode variant="cluster" size="md" style={{ opacity: '0.6' }}>
            <div style={{ 'font-weight': '600', 'font-size': '12px' }}>Jetton Master</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>(USDT)</div>
          </FlowNode>
        </FlowColumn>
      </FlowRow>
    </DiagramContainer>
  );
}
