/** @jsxImportSource solid-js */
/**
 * RedStoneArchDiagram - RedStone pull-model oracle architecture
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowColumn } from '@primitives/FlowColumn';

export function RedStoneArchDiagram() {
  return (
    <DiagramContainer title="Архитектура RedStone (pull-модель)" color="emerald">
      <FlowColumn gap={12}>
        <FlowNode variant="monitoring" size="md">
          <div style={{ 'font-weight': '600' }}>Data Sources (биржи, API)</div>
        </FlowNode>
        <Arrow direction="down" label="подписанные данные" />
        <FlowNode variant="storage" size="md">
          <div style={{ 'font-weight': '600' }}>Decentralized Cache Layer</div>
          <div style={{ 'font-size': '11px', opacity: '0.7' }}>(off-chain)</div>
        </FlowNode>
        <Arrow direction="down" label="dApp запрашивает через SDK" />
        <FlowNode variant="app" size="md">
          <div style={{ 'font-weight': '600' }}>Пользователь</div>
          <div style={{ 'font-size': '11px', opacity: '0.7' }}>прикрепляет данные к вызову</div>
        </FlowNode>
        <Arrow direction="down" />
        <FlowNode variant="service" size="md">
          <div style={{ 'font-weight': '600' }}>Smart Contract</div>
          <div style={{ 'font-size': '11px', opacity: '0.7' }}>проверяет подпись и использует данные</div>
        </FlowNode>
      </FlowColumn>
    </DiagramContainer>
  );
}
