/**
 * NominatorPoolDiagram - Nominator pool staking structure
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';

export function NominatorPoolDiagram() {
  return (
    <DiagramContainer title="Номинаторский пул (устаревший)" color="amber">
      <FlowNode variant="cluster" size="lg" style={{ width: '100%' }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>Validator Operator (управляет)</div>
        <div style={{
          fontSize: 12,
          opacity: 0.8,
          fontFamily: 'monospace',
          textAlign: 'left',
          lineHeight: 1.6,
        }}>
          <div>Nominator A: 50,000 TON</div>
          <div>Nominator B: 100,000 TON</div>
          <div>Nominator C: 30,000 TON</div>
          <div>Operator:    320,000 TON</div>
          <div style={{ marginTop: 8, borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: 6, fontWeight: 600 }}>
            Общий стейк: 500,000 TON
          </div>
          <div style={{ color: 'rgba(245, 158, 11, 0.8)' }}>→ подаётся в Elector</div>
        </div>
      </FlowNode>
    </DiagramContainer>
  );
}
