/**
 * BridgeSolutionDiagram - TON Connect bridge solution
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';

export function BridgeSolutionDiagram() {
  return (
    <DiagramContainer title="Решение через Bridge" color="emerald">
      <FlowRow gap={16}>
        <FlowNode variant="app" size="md">
          <div style={{ fontWeight: 600 }}>dApp</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>(браузер)</div>
          <div style={{ fontSize: 10, opacity: 0.5 }}>desktop</div>
        </FlowNode>

        <Arrow direction="right" label="SSE подписка" />

        <FlowNode variant="connector" size="md">
          <div style={{ fontWeight: 600 }}>Bridge</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>(HTTP-сервер)</div>
          <div style={{ fontSize: 10, opacity: 0.5 }}>relay only</div>
        </FlowNode>

        <Arrow direction="right" label="SSE подписка" />

        <FlowNode variant="security" size="md">
          <div style={{ fontWeight: 600 }}>Кошелёк</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>(телефон)</div>
          <div style={{ fontSize: 10, opacity: 0.5 }}>mobile</div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}
