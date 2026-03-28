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
          <div style={{ fontWeight: 600, marginBottom: 6 }}>NFT Collection (1 контракт)</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace', textAlign: 'left' }}>
            <div>metadata: "Cool Cats TON"</div>
            <div>next_item_index: 10000</div>
            <div>owner: 0xCreator...</div>
          </div>
        </FlowNode>

        <div style={{ textAlign: 'center' }}>
          <Arrow direction="down" label="deploy_nft_item()" />
        </div>

        <FlowRow gap={12}>
          {items.map((item) => (
            <FlowNode key={item.index} variant="database" size="md">
              <div style={{ fontWeight: 600, fontSize: 12 }}>NFT Item #{item.index}</div>
              <div style={{ fontSize: 10, opacity: 0.7, marginTop: 2 }}>(отдельный контракт)</div>
              <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace', marginTop: 4, textAlign: 'left' }}>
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
