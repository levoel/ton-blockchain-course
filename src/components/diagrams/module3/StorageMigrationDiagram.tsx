/** @jsxImportSource solid-js */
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
          <div style={{ 'font-weight': '600', 'margin-bottom': '6px' }}>Старый формат</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>version: 1</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>admin: Address</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>balance: uint128</div>
        </FlowNode>

        <Arrow direction="right" label="миграция" />

        <FlowNode variant="connector" size="lg">
          <div style={{ 'font-weight': '600', 'margin-bottom': '6px' }}>Новый формат</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>version: 2</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>admin: Address</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>balance: uint256 ← расширен</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>last_updated: uint32 ← новое</div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}
