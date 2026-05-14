/** @jsxImportSource solid-js */
/**
 * NominatorPoolDiagram - Nominator pool staking structure
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';

export function NominatorPoolDiagram() {
  return (
    <DiagramContainer title="Номинаторский пул (устаревший)" color="amber">
      <FlowNode variant="cluster" size="lg" style={{ width: '100%' }}>
        <div style={{ 'font-weight': '600', 'margin-bottom': '8px' }}>Validator Operator (управляет)</div>
        <div style={{
          'font-size': '12px',
          opacity: '0.8',
          'font-family': 'monospace',
          'text-align': 'left',
          'line-height': '1.6',
        }}>
          <div>Nominator A: 50,000 TON</div>
          <div>Nominator B: 100,000 TON</div>
          <div>Nominator C: 30,000 TON</div>
          <div>Operator:    320,000 TON</div>
          <div style={{ 'margin-top': '8px', 'border-top': '1px solid rgba(255,255,255,0.15)', 'padding-top': '6px', 'font-weight': '600' }}>
            Общий стейк: 500,000 TON
          </div>
          <div style={{ color: 'rgba(245, 158, 11, 0.8)' }}>→ подаётся в Elector</div>
        </div>
      </FlowNode>
    </DiagramContainer>
  );
}
