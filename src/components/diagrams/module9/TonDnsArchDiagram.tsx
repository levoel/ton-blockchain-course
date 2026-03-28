/**
 * TonDnsArchDiagram - Three-level TON DNS architecture
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowColumn } from '@primitives/FlowColumn';

export function TonDnsArchDiagram() {
  return (
    <DiagramContainer title="Трёхуровневая архитектура TON DNS" color="purple">
      <FlowColumn gap={12}>
        <FlowNode variant="cluster" size="lg" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>Root DNS Resolver</div>
              <div style={{ fontSize: 11, opacity: 0.8 }}>(config param #4)</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4, fontFamily: 'monospace' }}>
                .ton → Collection
                <br />.t.me → Collection
              </div>
            </div>
            <div style={{ fontSize: 10, opacity: 0.5, textAlign: 'right' }}>
              Masterchain<br />Один на всю сеть
            </div>
          </div>
        </FlowNode>

        <Arrow direction="down" label='resolve("alice.ton")' />

        <FlowNode variant="database" size="lg" style={{ width: '100%' }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>.ton Collection</div>
          <div style={{ fontSize: 11, opacity: 0.8 }}>DNS-резолвер зоны .ton + NFT-коллекция (TEP-62)</div>
          <div style={{ fontSize: 11, opacity: 0.7, fontFamily: 'monospace', marginTop: 4 }}>
            index = sha256("alice") → адрес NFT item
          </div>
        </FlowNode>

        <Arrow direction="down" />

        <FlowNode variant="service" size="lg" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>"alice.ton" Domain NFT</div>
              <div style={{ fontSize: 11, opacity: 0.8 }}>(NFT Item)</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>
                Owner: Alice | TEP-62 compatible | Tradeable
              </div>
            </div>
            <div style={{ fontSize: 11, opacity: 0.6, textAlign: 'right', fontFamily: 'monospace' }}>
              DNS-записи:<br />
              wallet address<br />
              ADNL address<br />
              Storage Bag ID<br />
              next resolver
            </div>
          </div>
        </FlowNode>
      </FlowColumn>
    </DiagramContainer>
  );
}
