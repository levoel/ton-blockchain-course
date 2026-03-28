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
            <div style={{ fontWeight: 600, fontSize: 11 }}>Pyth Publishers</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>(источники данных)</div>
          </FlowNode>
          <Arrow direction="right" />
          <FlowNode variant="storage" size="sm">
            <div style={{ fontWeight: 600, fontSize: 11 }}>Hermes API</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>(off-chain сервер)</div>
          </FlowNode>
          <Arrow direction="right" />
          <FlowNode variant="service" size="sm">
            <div style={{ fontWeight: 600, fontSize: 11 }}>TON Pyth Contract</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>(on-chain)</div>
          </FlowNode>
        </FlowRow>

        <div style={{ textAlign: 'center' }}>
          <Arrow direction="down" label="dApp запрашивает свежие данные" />
        </div>

        <FlowRow>
          <FlowNode variant="compute" size="md">
            <div style={{ fontWeight: 600, fontSize: 12 }}>Рассчитать комиссию</div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>+ отправить update tx</div>
          </FlowNode>
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}
