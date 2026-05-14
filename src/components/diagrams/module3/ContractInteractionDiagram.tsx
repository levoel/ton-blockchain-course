/** @jsxImportSource solid-js */
/**
 * ContractInteractionDiagram - Two contracts communicating via messages
 *
 * Basic actor interaction: Contract A sends message to Contract B.
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';

export function ContractInteractionDiagram() {
  return (
    <DiagramContainer title="Взаимодействие контрактов" color="blue">
      <FlowRow gap={24}>
        <FlowNode variant="app" size="lg">
          <div style={{ 'font-weight': '600' }}>Контракт A</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'margin-top': '4px' }}>state</div>
          <div style={{ 'font-size': '11px', opacity: '0.8' }}>code</div>
          <div style={{ 'font-size': '11px', opacity: '0.8' }}>balance: 5 TON</div>
        </FlowNode>

        <Arrow direction="right" label="сообщение" />

        <FlowNode variant="service" size="lg">
          <div style={{ 'font-weight': '600' }}>Контракт B</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'margin-top': '4px' }}>state</div>
          <div style={{ 'font-size': '11px', opacity: '0.8' }}>code</div>
          <div style={{ 'font-size': '11px', opacity: '0.8' }}>balance: 3 TON</div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}
