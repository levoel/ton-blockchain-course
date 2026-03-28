/**
 * DirectConnectionProblemDiagram - Problem of no direct dApp-wallet connection
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { FlowRow } from '@primitives/FlowRow';

export function DirectConnectionProblemDiagram() {
  return (
    <DiagramContainer title="Проблема прямого соединения" color="rose">
      <FlowRow gap={24}>
        <FlowNode variant="app" size="lg">
          <div style={{ fontWeight: 600 }}>dApp</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>(браузер)</div>
          <div style={{ fontSize: 11, opacity: 0.5, marginTop: 2 }}>desktop</div>
        </FlowNode>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          color: 'rgba(244, 63, 94, 0.7)',
          fontSize: 12,
          fontFamily: 'monospace',
        }}>
          ◄── ??? ──►
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>
            нет прямого соединения
          </div>
        </div>

        <FlowNode variant="security" size="lg">
          <div style={{ fontWeight: 600 }}>Кошелёк</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>(телефон)</div>
          <div style={{ fontSize: 11, opacity: 0.5, marginTop: 2 }}>mobile</div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}
