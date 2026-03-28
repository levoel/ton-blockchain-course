/**
 * Erc20VsJettonDiagram - ERC-20 single contract vs Jetton multi-contract
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { FlowRow } from '@primitives/FlowRow';

export function Erc20VsJettonDiagram() {
  return (
    <DiagramContainer title="ERC-20 (Ethereum) — ОДИН контракт" color="rose">
      <FlowRow>
        <FlowNode variant="database" size="lg">
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Token Contract</div>
          <div style={{ fontSize: 12, opacity: 0.8, fontFamily: 'monospace', textAlign: 'left' }}>
            <div>balances:</div>
            <div style={{ paddingLeft: 12 }}>Alice  =&gt; 500</div>
            <div style={{ paddingLeft: 12 }}>Bob    =&gt; 300</div>
            <div style={{ paddingLeft: 12 }}>Carol  =&gt; 200</div>
            <div style={{ marginTop: 6 }}>totalSupply: 1000</div>
          </div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}
