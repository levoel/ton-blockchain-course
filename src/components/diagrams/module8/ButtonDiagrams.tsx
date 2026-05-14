/** @jsxImportSource solid-js */
/**
 * MainButtonDiagram - MainButton UI position in Mini App
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { FlowColumn } from '@primitives/FlowColumn';

export function MainButtonDiagram() {
  return (
    <DiagramContainer title="MainButton в Mini App" color="blue">
      <FlowNode variant="cluster" size="lg" style={{ width: '100%', 'max-width': '320px', margin: '0 auto' }}>
        <FlowColumn gap={8}>
          <div style={{
            padding: '24px 16px',
            'text-align': 'center',
            color: 'rgba(255,255,255,0.5)',
            'font-size': '12px',
          }}>
            Содержимое Mini App
          </div>
          <div style={{
            'border-top': '1px solid rgba(255,255,255,0.15)',
            'padding-top': '8px',
            display: 'flex',
            'align-items': 'center',
            gap: '8px',
          }}>
            <FlowNode variant="connector" size="md" style={{ width: '100%', 'text-align': 'center' }}>
              Оформить заказ
            </FlowNode>
            <span style={{ 'font-size': '10px', color: 'rgba(255,255,255,0.4)', 'white-space': 'nowrap' }}>← MainButton</span>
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
      <FlowNode variant="cluster" size="lg" style={{ width: '100%', 'max-width': '320px', margin: '0 auto' }}>
        <FlowColumn gap={8}>
          <div style={{
            display: 'flex',
            'align-items': 'center',
            gap: '8px',
            'border-bottom': '1px solid rgba(255,255,255,0.15)',
            'padding-bottom': '8px',
          }}>
            <span style={{ color: 'rgba(96, 165, 250, 0.8)', 'font-size': '14px' }}>←</span>
            <span style={{ color: 'rgba(255,255,255,0.7)', 'font-size': '12px', 'font-weight': '600' }}>Детали товара</span>
            <span style={{ 'font-size': '10px', color: 'rgba(255,255,255,0.4)', 'margin-left': 'auto', 'white-space': 'nowrap' }}>← BackButton</span>
          </div>
          <div style={{
            padding: '24px 16px',
            'text-align': 'center',
            color: 'rgba(255,255,255,0.5)',
            'font-size': '12px',
          }}>
            Содержимое экрана
          </div>
        </FlowColumn>
      </FlowNode>
    </DiagramContainer>
  );
}
