/**
 * SbtCollectionDiagram - SBT Collection → SBT Item architecture
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function SbtCollectionDiagram() {
  return (
    <DiagramContainer title="SBT Collection → Item" color="purple">
      <FlowColumn gap={16}>
        <FlowNode variant="cluster" size="lg">
          <div style={{ fontWeight: 600, marginBottom: 6 }}>SBT Collection (1 контракт)</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace', textAlign: 'left' }}>
            <div>metadata: "Course Certificates"</div>
            <div>next_item_index: 500</div>
            <div>owner: 0xIssuer...</div>
          </div>
        </FlowNode>

        <Arrow direction="down" label="deploy_sbt_item()" />

        <FlowNode variant="security" size="lg">
          <div style={{ fontWeight: 600, marginBottom: 6 }}>SBT Item #42 (отдельный контракт)</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace', textAlign: 'left' }}>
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
