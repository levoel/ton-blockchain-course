/** @jsxImportSource solid-js */
/**
 * SbtCollectionDiagram - SBT Collection → SBT Item architecture
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowColumn } from '@primitives/FlowColumn';

export function SbtCollectionDiagram() {
  return (
    <DiagramContainer title="SBT Collection → Item" color="purple">
      <FlowColumn gap={16}>
        <FlowNode variant="cluster" size="lg">
          <div style={{ 'font-weight': '600', 'margin-bottom': '6px' }}>SBT Collection (1 контракт)</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace', 'text-align': 'left' }}>
            <div>metadata: "Course Certificates"</div>
            <div>next_item_index: 500</div>
            <div>owner: 0xIssuer...</div>
          </div>
        </FlowNode>

        <Arrow direction="down" label="deploy_sbt_item()" />

        <FlowNode variant="security" size="lg">
          <div style={{ 'font-weight': '600', 'margin-bottom': '6px' }}>SBT Item #42 (отдельный контракт)</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace', 'text-align': 'left' }}>
            <div>index: 42</div>
            <div>collection: 0xCollection...</div>
            <div>owner: 0xStudent... (НАВСЕГДА!)</div>
            <div>authority: 0xIssuer...</div>
            <div>revoked_at: 0 (не отозван)</div>
            <div>{'content: {diploma data}'}</div>
          </div>
        </FlowNode>
      </FlowColumn>
    </DiagramContainer>
  );
}
