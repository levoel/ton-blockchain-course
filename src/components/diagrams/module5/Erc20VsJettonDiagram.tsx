/** @jsxImportSource solid-js */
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
          <div style={{ 'font-weight': '600', 'margin-bottom': '6px' }}>Token Contract</div>
          <div style={{ 'font-size': '12px', opacity: '0.8', 'font-family': 'monospace', 'text-align': 'left' }}>
            <div>balances:</div>
            <div style={{ 'padding-left': '12px' }}>Alice  =&gt; 500</div>
            <div style={{ 'padding-left': '12px' }}>Bob    =&gt; 300</div>
            <div style={{ 'padding-left': '12px' }}>Carol  =&gt; 200</div>
            <div style={{ 'margin-top': '6px' }}>totalSupply: 1000</div>
          </div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}
