/**
 * StorageMigrationDiagram - Old format vs new format data migration
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';

export function StorageMigrationDiagram() {
  return (
    <DiagramContainer title="Миграция хранилища" color="amber">
      <FlowRow gap={24}>
        <FlowNode variant="storage" size="lg">
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Старый формат</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>version: 1</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>admin: Address</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>balance: uint128</div>
        </FlowNode>

        <Arrow direction="right" label="миграция" />

        <FlowNode variant="connector" size="lg">
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Новый формат</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>version: 2</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>admin: Address</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>balance: uint256 ← расширен</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>last_updated: uint32 ← новое</div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}
