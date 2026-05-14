/** @jsxImportSource solid-js */
/**
 * PythFlowDiagram - Pyth price update flow
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function PythFlowDiagram() {
  return (
    <DiagramContainer title="Поток обновления цены через Pyth" color="amber">
      <FlowColumn gap={12}>
        <FlowRow gap={12}>
          <FlowNode variant="monitoring" size="sm">
            <div style={{ 'font-weight': '600', 'font-size': '11px' }}>Pyth Publishers</div>
            <div style={{ 'font-size': '10px', opacity: '0.7' }}>(источники данных)</div>
          </FlowNode>
          <Arrow direction="right" />
          <FlowNode variant="storage" size="sm">
            <div style={{ 'font-weight': '600', 'font-size': '11px' }}>Hermes API</div>
            <div style={{ 'font-size': '10px', opacity: '0.7' }}>(off-chain сервер)</div>
          </FlowNode>
          <Arrow direction="right" />
          <FlowNode variant="service" size="sm">
            <div style={{ 'font-weight': '600', 'font-size': '11px' }}>TON Pyth Contract</div>
            <div style={{ 'font-size': '10px', opacity: '0.7' }}>(on-chain)</div>
          </FlowNode>
        </FlowRow>

        <div style={{ 'text-align': 'center' }}>
          <Arrow direction="down" label="dApp запрашивает свежие данные" />
        </div>

        <FlowRow>
          <FlowNode variant="compute" size="md">
            <div style={{ 'font-weight': '600', 'font-size': '12px' }}>Рассчитать комиссию</div>
            <div style={{ 'font-size': '11px', opacity: '0.7' }}>+ отправить update tx</div>
          </FlowNode>
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}
