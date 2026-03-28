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
            <div style={{ fontSize: 10, opacity: 0.5, textAlign: 'center' }}>TON Blockchain</div>
            <FlowNode variant="service" size="md">
              <div style={{ fontWeight: 600 }}>Bridge Contract</div>
              <div style={{ fontSize: 11, opacity: 0.7 }}>(Lock TON)</div>
            </FlowNode>
          </FlowColumn>

          <FlowColumn gap={4}>
            <Arrow direction="right" label="Оракулы (консенсус)" />
            <Arrow direction="left" />
          </FlowColumn>

          <FlowColumn gap={4}>
            <div style={{ fontSize: 10, opacity: 0.5, textAlign: 'center' }}>Ethereum</div>
            <FlowNode variant="database" size="md">
              <div style={{ fontWeight: 600 }}>Wrapped TONCOIN</div>
              <div style={{ fontSize: 11, opacity: 0.7 }}>(ERC-20 mint)</div>
            </FlowNode>
          </FlowColumn>
        </FlowRow>

        <div style={{
          fontSize: 11,
          color: 'rgba(255,255,255,0.6)',
          fontFamily: 'monospace',
          lineHeight: 1.8,
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{ color: 'rgba(96, 165, 250, 0.8)', fontWeight: 600, marginBottom: 4 }}>TON → Ethereum:</div>
          <div>1. Пользователь → TON в Bridge Contract</div>
          <div>2. Оракулы → консенсус (мультиподпись)</div>
          <div>3. Wrapped TONCOIN минтится на Ethereum</div>
          <div style={{ color: 'rgba(167, 139, 250, 0.8)', fontWeight: 600, marginTop: 8, marginBottom: 4 }}>Обратный (Burn-and-Mint):</div>
          <div>1. Wrapped TONCOIN burn на Ethereum</div>
          <div>2. Оракулы фиксируют burn</div>
          <div>3. Bridge разблокирует оригинальные TON</div>
        </div>
      </FlowColumn>
    </DiagramContainer>
  );
}
