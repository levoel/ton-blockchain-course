/** @jsxImportSource solid-js */
/**
 * TlbSchemaDiagram - Cell vs TL-B schema comparison
 *
 * Shows raw cell data alongside its TL-B meaning.
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';

export function TlbSchemaDiagram() {
  return (
    <DiagramContainer title="Ячейка (Cell) vs TL-B схема" color="purple">
      <FlowRow gap={24}>
        <FlowNode variant="storage" size="lg">
          <div style={{ 'font-weight': '600', 'margin-bottom': '4px' }}>Ячейка (Cell)</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>1010...0011 (биты)</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>ref0, ref1 (ссылки)</div>
          <div style={{ 'font-size': '10px', opacity: '0.5', 'margin-top': '4px' }}>"сырые данные"</div>
        </FlowNode>

        <Arrow direction="right" />

        <FlowNode variant="connector" size="lg">
          <div style={{ 'font-weight': '600', 'margin-bottom': '4px' }}>TL-B</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>op:uint32 query_id:uint64</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>amount:Coins destination:MsgAddr</div>
          <div style={{ 'font-size': '10px', opacity: '0.5', 'margin-top': '4px' }}>"что означают эти данные"</div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}
