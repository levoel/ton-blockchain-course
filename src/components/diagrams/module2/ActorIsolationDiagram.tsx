/** @jsxImportSource solid-js */
/**
 * ActorIsolationDiagram - State isolation between two contract actors
 *
 * Shows Contract A and Contract B as isolated actors communicating only via messages.
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function ActorIsolationDiagram() {
  return (
    <DiagramContainer title="Изоляция состояния акторов" color="blue">
      <FlowRow gap={24}>
        <FlowColumn gap={4}>
          <FlowNode variant="app" size="lg">
            <div style={{ 'font-weight': '600' }}>Контракт A</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'margin-top': '4px' }}>state_A</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>code_A</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>balance_A</div>
          </FlowNode>
        </FlowColumn>

        <FlowColumn gap={4}>
          <Arrow direction="right" label="сообщение" />
        </FlowColumn>

        <FlowColumn gap={4}>
          <FlowNode variant="service" size="lg">
            <div style={{ 'font-weight': '600' }}>Контракт B</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'margin-top': '4px' }}>state_B</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>code_B</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>balance_B</div>
          </FlowNode>
        </FlowColumn>
      </FlowRow>
    </DiagramContainer>
  );
}
