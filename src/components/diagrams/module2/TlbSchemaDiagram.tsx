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
          <div style={{ fontWeight: 600, marginBottom: 4 }}>Ячейка (Cell)</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>1010...0011 (биты)</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>ref0, ref1 (ссылки)</div>
          <div style={{ fontSize: 10, opacity: 0.5, marginTop: 4 }}>"сырые данные"</div>
        </FlowNode>

        <Arrow direction="right" />

        <FlowNode variant="connector" size="lg">
          <div style={{ fontWeight: 600, marginBottom: 4 }}>TL-B</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>op:uint32 query_id:uint64</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace' }}>amount:Coins destination:MsgAddr</div>
          <div style={{ fontSize: 10, opacity: 0.5, marginTop: 4 }}>"что означают эти данные"</div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}
