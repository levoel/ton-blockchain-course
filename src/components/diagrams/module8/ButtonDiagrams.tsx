/**
 * MainButtonDiagram - MainButton UI position in Mini App
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { FlowColumn } from '@primitives/FlowColumn';

export function MainButtonDiagram() {
  return (
    <DiagramContainer title="MainButton в Mini App" color="blue">
      <FlowNode variant="cluster" size="lg" style={{ width: '100%', maxWidth: 320, margin: '0 auto' }}>
        <FlowColumn gap={8}>
          <div style={{
            padding: '24px 16px',
            textAlign: 'center',
            color: 'rgba(255,255,255,0.5)',
            fontSize: 12,
          }}>
            Содержимое Mini App
          </div>
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.15)',
            paddingTop: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}>
            <FlowNode variant="connector" size="md" style={{ width: '100%', textAlign: 'center' }}>
              Оформить заказ
            </FlowNode>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap' }}>← MainButton</span>
          </div>
        </FlowColumn>
      </FlowNode>
    </DiagramContainer>
  );
}

/**
 * BackButtonDiagram - BackButton UI position in Mini App
 */

export function BackButtonDiagram() {
  return (
    <DiagramContainer title="BackButton в Mini App" color="blue">
      <FlowNode variant="cluster" size="lg" style={{ width: '100%', maxWidth: 320, margin: '0 auto' }}>
        <FlowColumn gap={8}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            borderBottom: '1px solid rgba(255,255,255,0.15)',
            paddingBottom: 8,
          }}>
            <span style={{ color: 'rgba(96, 165, 250, 0.8)', fontSize: 14 }}>←</span>
            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 600 }}>Детали товара</span>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginLeft: 'auto', whiteSpace: 'nowrap' }}>← BackButton</span>
          </div>
          <div style={{
            padding: '24px 16px',
            textAlign: 'center',
            color: 'rgba(255,255,255,0.5)',
            fontSize: 12,
          }}>
            Содержимое экрана
          </div>
        </FlowColumn>
      </FlowNode>
    </DiagramContainer>
  );
}
