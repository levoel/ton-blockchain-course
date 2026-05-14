/** @jsxImportSource solid-js */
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
          <div style={{ display: 'flex', 'justify-content': 'space-between', 'align-items': 'start' }}>
            <div>
              <div style={{ 'font-weight': '600', 'margin-bottom': '4px' }}>Root DNS Resolver</div>
              <div style={{ 'font-size': '11px', opacity: '0.8' }}>(config param #4)</div>
              <div style={{ 'font-size': '11px', opacity: '0.7', 'margin-top': '4px', 'font-family': 'monospace' }}>
                .ton → Collection
                <br />.t.me → Collection
              </div>
            </div>
            <div style={{ 'font-size': '10px', opacity: '0.5', 'text-align': 'right' }}>
              Masterchain<br />Один на всю сеть
            </div>
          </div>
        </FlowNode>

        <Arrow direction="down" label='resolve("alice.ton")' />

        <FlowNode variant="database" size="lg" style={{ width: '100%' }}>
          <div style={{ 'font-weight': '600', 'margin-bottom': '4px' }}>.ton Collection</div>
          <div style={{ 'font-size': '11px', opacity: '0.8' }}>DNS-резолвер зоны .ton + NFT-коллекция (TEP-62)</div>
          <div style={{ 'font-size': '11px', opacity: '0.7', 'font-family': 'monospace', 'margin-top': '4px' }}>
            index = sha256("alice") → адрес NFT item
          </div>
        </FlowNode>

        <Arrow direction="down" />

        <FlowNode variant="service" size="lg" style={{ width: '100%' }}>
          <div style={{ display: 'flex', 'justify-content': 'space-between', 'align-items': 'start' }}>
            <div>
              <div style={{ 'font-weight': '600', 'margin-bottom': '4px' }}>"alice.ton" Domain NFT</div>
              <div style={{ 'font-size': '11px', opacity: '0.8' }}>(NFT Item)</div>
              <div style={{ 'font-size': '11px', opacity: '0.7', 'margin-top': '4px' }}>
                Owner: Alice | TEP-62 compatible | Tradeable
              </div>
            </div>
            <div style={{ 'font-size': '11px', opacity: '0.6', 'text-align': 'right', 'font-family': 'monospace' }}>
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
