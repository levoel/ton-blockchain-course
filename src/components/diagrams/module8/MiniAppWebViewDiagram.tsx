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
        <div style={{ fontWeight: 600, marginBottom: 8 }}>Telegram Client (iOS / Android / Desktop)</div>
        <FlowColumn gap={8}>
          <FlowNode variant="app" size="sm" style={{ width: '100%' }}>
            Native UI (чат, кнопки)
          </FlowNode>
          <FlowNode variant="service" size="lg" style={{ width: '100%' }}>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>WebView</div>
            <FlowColumn gap={4}>
              <FlowNode variant="connector" size="sm" style={{ width: '100%' }}>
                <div style={{ fontSize: 11 }}>telegram-web-app.js</div>
                <div style={{ fontSize: 10, opacity: 0.7 }}>(инъекция Telegram)</div>
              </FlowNode>
              <FlowNode variant="compute" size="sm" style={{ width: '100%' }}>
                <div style={{ fontSize: 11 }}>Ваше Mini App (HTML/JS)</div>
              </FlowNode>
            </FlowColumn>
          </FlowNode>
        </FlowColumn>
      </FlowNode>
    </DiagramContainer>
  );
}
