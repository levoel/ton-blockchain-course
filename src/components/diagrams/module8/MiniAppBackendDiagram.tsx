/** @jsxImportSource solid-js */
/**
 * MiniAppBackendDiagram - Mini App ↔ Backend ↔ Telegram API architecture
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function MiniAppBackendDiagram() {
  return (
    <DiagramContainer title="Архитектура Mini App + Backend" color="amber">
      <FlowRow gap={16} align="start">
        <FlowColumn gap={8}>
          <FlowNode variant="app" size="md">
            <div style={{ 'font-weight': '600' }}>Telegram Client</div>
          </FlowNode>
          <Arrow direction="down" label="Bot API" />
          <FlowNode variant="service" size="md">
            <div style={{ 'font-weight': '600' }}>Telegram API</div>
          </FlowNode>
        </FlowColumn>

        <FlowColumn gap={8}>
          <div style={{ 'font-size': '11px', color: 'rgba(255,255,255,0.4)', 'text-align': 'center' }}>WebView</div>
          <Arrow direction="right" />
        </FlowColumn>

        <FlowColumn gap={8}>
          <FlowNode variant="compute" size="md">
            <div style={{ 'font-weight': '600' }}>Mini App</div>
            <div style={{ 'font-size': '11px', opacity: '0.7' }}>(frontend)</div>
          </FlowNode>
          <Arrow direction="down" label="HTTPS" />
          <FlowNode variant="security" size="md">
            <div style={{ 'font-weight': '600' }}>Ваш Backend</div>
            <div style={{ 'font-size': '11px', opacity: '0.7' }}>(валидация initData)</div>
          </FlowNode>
        </FlowColumn>
      </FlowRow>
    </DiagramContainer>
  );
}
