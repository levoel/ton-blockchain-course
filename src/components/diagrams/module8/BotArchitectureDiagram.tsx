/** @jsxImportSource solid-js */
/**
 * BotArchitectureDiagram - Bot + Mini App + Backend architecture
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function BotArchitectureDiagram() {
  return (
    <DiagramContainer title="Архитектура: Bot + Mini App + Backend" color="blue">
      <FlowColumn gap={12}>
        <FlowRow>
          <FlowNode variant="app" size="sm">Пользователь</FlowNode>
        </FlowRow>
        <Arrow direction="down" />
        <FlowRow gap={16} align="start">
          <FlowColumn gap={8}>
            <FlowNode variant="service" size="md">
              <div style={{ 'font-weight': '600' }}>Telegram Client</div>
            </FlowNode>
            <Arrow direction="down" label="Bot API" />
            <FlowNode variant="cluster" size="md">
              <div style={{ 'font-weight': '600' }}>Telegram Servers</div>
            </FlowNode>
          </FlowColumn>

          <FlowColumn gap={4}>
            <div style={{ 'font-size': '11px', color: 'rgba(255,255,255,0.4)' }}>WebView</div>
            <Arrow direction="right" />
          </FlowColumn>

          <FlowColumn gap={8}>
            <FlowNode variant="compute" size="md">
              <div style={{ 'font-weight': '600' }}>Mini App</div>
              <div style={{ 'font-size': '11px', opacity: '0.7' }}>(frontend)</div>
            </FlowNode>
            <Arrow direction="down" label="HTTPS API" />
            <FlowNode variant="security" size="md">
              <div style={{ 'font-weight': '600' }}>Bot/Backend</div>
              <div style={{ 'font-size': '11px', opacity: '0.7' }}>(server)</div>
            </FlowNode>
          </FlowColumn>
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}
