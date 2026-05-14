/** @jsxImportSource solid-js */
/**
 * BridgeDiagram - TON ↔ Ethereum bridge architecture
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function BridgeDiagram() {
  return (
    <DiagramContainer title="TON ↔ Ethereum Bridge" color="purple">
      <FlowColumn gap={16}>
        <FlowRow gap={16}>
          <FlowColumn gap={4}>
            <div style={{ 'font-size': '10px', opacity: '0.5', 'text-align': 'center' }}>TON Blockchain</div>
            <FlowNode variant="service" size="md">
              <div style={{ 'font-weight': '600' }}>Bridge Contract</div>
              <div style={{ 'font-size': '11px', opacity: '0.7' }}>(Lock TON)</div>
            </FlowNode>
          </FlowColumn>

          <FlowColumn gap={4}>
            <Arrow direction="right" label="Оракулы (консенсус)" />
            <Arrow direction="left" />
          </FlowColumn>

          <FlowColumn gap={4}>
            <div style={{ 'font-size': '10px', opacity: '0.5', 'text-align': 'center' }}>Ethereum</div>
            <FlowNode variant="database" size="md">
              <div style={{ 'font-weight': '600' }}>Wrapped TONCOIN</div>
              <div style={{ 'font-size': '11px', opacity: '0.7' }}>(ERC-20 mint)</div>
            </FlowNode>
          </FlowColumn>
        </FlowRow>

        <div style={{
          'font-size': '11px',
          color: 'rgba(255,255,255,0.6)',
          'font-family': 'monospace',
          'line-height': '1.8',
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.03)',
          'border-radius': '8px',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{ color: 'rgba(96, 165, 250, 0.8)', 'font-weight': '600', 'margin-bottom': '4px' }}>TON → Ethereum:</div>
          <div>1. Пользователь → TON в Bridge Contract</div>
          <div>2. Оракулы → консенсус (мультиподпись)</div>
          <div>3. Wrapped TONCOIN минтится на Ethereum</div>
          <div style={{ color: 'rgba(167, 139, 250, 0.8)', 'font-weight': '600', 'margin-top': '8px', 'margin-bottom': '4px' }}>Обратный (Burn-and-Mint):</div>
          <div>1. Wrapped TONCOIN burn на Ethereum</div>
          <div>2. Оракулы фиксируют burn</div>
          <div>3. Bridge разблокирует оригинальные TON</div>
        </div>
      </FlowColumn>
    </DiagramContainer>
  );
}
