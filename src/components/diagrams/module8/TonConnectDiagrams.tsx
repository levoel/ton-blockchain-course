/** @jsxImportSource solid-js */
/**
 * TonConnectExternalDiagram - External wallet connection flow via bridge
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function TonConnectExternalDiagram() {
  return (
    <DiagramContainer title="Подключение внешнего кошелька через Bridge" color="blue">
      <FlowColumn gap={10}>
        <FlowRow gap={24}>
          <FlowNode variant="app" size="sm">Mini App</FlowNode>
          <FlowNode variant="connector" size="sm">Bridge Server</FlowNode>
          <FlowNode variant="security" size="sm">Кошелёк (внешний)</FlowNode>
        </FlowRow>
        {[
          { from: 0, label: 'QR / deeplink', dir: 'right' as const },
          { from: 0, label: 'SSE subscribe', dir: 'right' as const },
          { from: 2, label: 'scan + connect', dir: 'left' as const },
          { from: 1, label: 'encrypted response', dir: 'left' as const },
        ].map((step) => (
          <div style={{
            'font-size': '11px',
            color: 'rgba(255,255,255,0.6)',
            'font-family': 'monospace',
            'text-align': 'center',
            padding: '4px 0',
          }}>
            {step.label}
          </div>
        ))}
        <div style={{
          'text-align': 'center',
          'font-size': '11px',
          color: 'rgba(52, 211, 153, 0.8)',
          'font-weight': '600',
          padding: '8px 0',
        }}>
          Сессия установлена
        </div>
      </FlowColumn>
    </DiagramContainer>
  );
}

/**
 * TonConnectEmbeddedDiagram - Embedded wallet connection (no bridge)
 */

export function TonConnectEmbeddedDiagram() {
  return (
    <DiagramContainer title="Встроенный кошелёк Telegram (без Bridge)" color="emerald">
      <FlowColumn gap={10}>
        <FlowNode variant="app" size="md">Mini App (в WebView)</FlowNode>
        <Arrow direction="down" label="window.tonconnect.send(request)" />
        <FlowNode variant="security" size="md">
          <div style={{ 'font-weight': '600' }}>Встроенный кошелёк Telegram</div>
          <div style={{ 'font-size': '11px', opacity: '0.7' }}>(в том же клиенте)</div>
        </FlowNode>
        <Arrow direction="up" label="response" />
        <div style={{
          'text-align': 'center',
          'font-size': '11px',
          color: 'rgba(52, 211, 153, 0.8)',
          'font-weight': '600',
        }}>
          Нет сети, нет QR, нет bridge
        </div>
      </FlowColumn>
    </DiagramContainer>
  );
}
