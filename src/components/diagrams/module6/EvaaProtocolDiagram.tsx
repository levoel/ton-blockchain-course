/** @jsxImportSource solid-js */
/**
 * EvaaProtocolDiagram - EVAA lending protocol flow
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function EvaaProtocolDiagram() {
  return (
    <DiagramContainer title="EVAA Protocol: Supply / Borrow" color="blue">
      <FlowColumn gap={16}>
        <FlowRow gap={32}>
          <FlowColumn gap={4}>
            <FlowNode variant="app" size="sm">Supplier (USDT)</FlowNode>
            <Arrow direction="down" label="supply USDT" />
          </FlowColumn>
          <FlowColumn gap={4}>
            <FlowNode variant="app" size="sm">Borrower (TON как залог)</FlowNode>
            <Arrow direction="down" label="supply TON (залог)" />
          </FlowColumn>
        </FlowRow>

        <FlowNode variant="cluster" size="lg" style={{ width: '100%' }}>
          <div style={{ 'font-weight': '600', 'margin-bottom': '6px' }}>EVAA Protocol</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace', 'text-align': 'left' }}>
            <div>Pool USDT: reserve = 100,000 USDT</div>
            <div>Pool TON:  reserve = 50,000 TON</div>
            <div style={{ 'margin-top': '4px' }}>Utilization USDT: 65%</div>
            <div>Borrow rate: зависит от utilization</div>
          </div>
        </FlowNode>

        <FlowRow gap={32}>
          <FlowColumn gap={4}>
            <Arrow direction="down" label="aUSDT (receipt)" />
            <FlowNode variant="connector" size="sm">
              <div style={{ 'font-size': '11px' }}>Supplier получает</div>
              <div style={{ 'font-size': '11px' }}>процентный доход</div>
            </FlowNode>
          </FlowColumn>
          <FlowColumn gap={4}>
            <Arrow direction="down" label="borrow USDT" />
            <FlowNode variant="connector" size="sm">
              <div style={{ 'font-size': '11px' }}>Borrower получает</div>
              <div style={{ 'font-size': '11px' }}>USDT, не продавая TON</div>
            </FlowNode>
          </FlowColumn>
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}
