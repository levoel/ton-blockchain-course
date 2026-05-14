/** @jsxImportSource solid-js */
/**
 * MiniAppWebViewDiagram - Telegram WebView architecture
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { FlowColumn } from '@primitives/FlowColumn';

export function MiniAppWebViewDiagram() {
  return (
    <DiagramContainer title="Архитектура Mini App в Telegram" color="blue">
      <FlowNode variant="cluster" size="lg" style={{ width: '100%' }}>
        <div style={{ 'font-weight': '600', 'margin-bottom': '8px' }}>Telegram Client (iOS / Android / Desktop)</div>
        <FlowColumn gap={8}>
          <FlowNode variant="app" size="sm" style={{ width: '100%' }}>
            Native UI (чат, кнопки)
          </FlowNode>
          <FlowNode variant="service" size="lg" style={{ width: '100%' }}>
            <div style={{ 'font-weight': '600', 'margin-bottom': '4px' }}>WebView</div>
            <FlowColumn gap={4}>
              <FlowNode variant="connector" size="sm" style={{ width: '100%' }}>
                <div style={{ 'font-size': '11px' }}>telegram-web-app.js</div>
                <div style={{ 'font-size': '10px', opacity: '0.7' }}>(инъекция Telegram)</div>
              </FlowNode>
              <FlowNode variant="compute" size="sm" style={{ width: '100%' }}>
                <div style={{ 'font-size': '11px' }}>Ваше Mini App (HTML/JS)</div>
              </FlowNode>
            </FlowColumn>
          </FlowNode>
        </FlowColumn>
      </FlowNode>
    </DiagramContainer>
  );
}
