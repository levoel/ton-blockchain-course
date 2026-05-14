/** @jsxImportSource solid-js */
/**
 * NftCollectionDiagram - NFT Collection → Items architecture
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

const items = [
  { index: 0, owner: '0xAlice...' },
  { index: 1, owner: '0xBob...' },
  { index: 'N', owner: '0xCarol...' },
];

export function NftCollectionDiagram() {
  return (
    <DiagramContainer title="NFT Collection → Items" color="purple">
      <FlowColumn gap={16}>
        <FlowNode variant="cluster" size="lg">
          <div style={{ 'font-weight': '600', 'margin-bottom': '6px' }}>NFT Collection (1 контракт)</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace', 'text-align': 'left' }}>
            <div>metadata: "Cool Cats TON"</div>
            <div>next_item_index: 10000</div>
            <div>owner: 0xCreator...</div>
          </div>
        </FlowNode>

        <div style={{ 'text-align': 'center' }}>
          <Arrow direction="down" label="deploy_nft_item()" />
        </div>

        <FlowRow gap={12}>
          {items.map((item) => (
            <FlowNode variant="database" size="md">
              <div style={{ 'font-weight': '600', 'font-size': '12px' }}>NFT Item #{item.index}</div>
              <div style={{ 'font-size': '10px', opacity: '0.7', 'margin-top': '2px' }}>(отдельный контракт)</div>
              <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace', 'margin-top': '4px', 'text-align': 'left' }}>
                <div>index: {item.index}</div>
                <div>collection: 0xColl...</div>
                <div>owner: {item.owner}</div>
                <div>{'content: {...}'}</div>
              </div>
            </FlowNode>
          ))}
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}
