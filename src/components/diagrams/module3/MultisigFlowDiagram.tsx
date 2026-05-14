/** @jsxImportSource solid-js */
/**
 * MultisigFlowDiagram - Multisig wallet order flow
 *
 * Shows signers creating and approving orders → execution.
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function MultisigFlowDiagram() {
  return (
    <DiagramContainer title="Поток Multisig: предложение → одобрение → исполнение" color="amber">
      <FlowRow gap={16}>
        <FlowColumn gap={8} align="end">
          <FlowRow gap={8}>
            <FlowNode variant="app" size="sm">Signer 1</FlowNode>
            <Arrow direction="right" label="CreateOrder" />
          </FlowRow>
          <FlowRow gap={8}>
            <FlowNode variant="app" size="sm">Signer 2</FlowNode>
            <Arrow direction="right" label="ApproveOrder" />
          </FlowRow>
          <FlowRow gap={8}>
            <FlowNode variant="app" size="sm">Signer 3</FlowNode>
            <Arrow direction="right" label="ApproveOrder" />
          </FlowRow>
        </FlowColumn>

        <FlowNode variant="security" size="lg">
          <div style={{ 'font-weight': '600' }}>MultisigWallet</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'margin-top': '4px' }}>threshold: 2</div>
          <div style={{ 'font-size': '11px', opacity: '0.8' }}>signers: 3</div>
          <div style={{ 'font-size': '11px', opacity: '0.8' }}>orders: map</div>
        </FlowNode>

        <Arrow direction="right" label="Execute" />

        <FlowNode variant="connector" size="md">send TON</FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}
