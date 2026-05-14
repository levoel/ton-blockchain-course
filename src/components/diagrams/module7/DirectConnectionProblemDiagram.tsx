/** @jsxImportSource solid-js */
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
          <div style={{ 'font-weight': '600' }}>dApp</div>
          <div style={{ 'font-size': '11px', opacity: '0.7' }}>(браузер)</div>
          <div style={{ 'font-size': '11px', opacity: '0.5', 'margin-top': '2px' }}>desktop</div>
        </FlowNode>

        <div style={{
          display: 'flex',
          'align-items': 'center',
          gap: '8px',
          color: 'rgba(244, 63, 94, 0.7)',
          'font-size': '12px',
          'font-family': 'monospace',
        }}>
          ◄── ??? ──►
          <div style={{ 'font-size': '10px', color: 'rgba(255,255,255,0.4)' }}>
            нет прямого соединения
          </div>
        </div>

        <FlowNode variant="security" size="lg">
          <div style={{ 'font-weight': '600' }}>Кошелёк</div>
          <div style={{ 'font-size': '11px', opacity: '0.7' }}>(телефон)</div>
          <div style={{ 'font-size': '11px', opacity: '0.5', 'margin-top': '2px' }}>mobile</div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}
