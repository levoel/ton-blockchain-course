/**
 * JettonProductionDiagram - Production Jetton 2.0 architecture
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function JettonProductionDiagram() {
  return (
    <DiagramContainer title="Архитектура Jetton 2.0" color="blue">
      <FlowColumn gap={12}>
        <FlowNode variant="cluster" size="lg" style={{ width: '100%' }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Jetton Master</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace', textAlign: 'left' }}>
            <div>total_supply: 1,000,000</div>
            <div>admin_address: EQA...</div>
            <div>content: метаданные (TEP-64)</div>
            <div>jetton_wallet_code: Cell (код)</div>
          </div>
        </FlowNode>

        <div style={{ textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
          Деплоит кошельки через state_init
        </div>
        <Arrow direction="down" />

        <FlowRow gap={8}>
          {['A', 'B', 'C'].map((letter, i) => (
            <FlowNode key={letter} variant="database" size="sm">
              <div style={{ fontWeight: 600, fontSize: 11 }}>Wallet {letter}</div>
              <div style={{ fontSize: 10, opacity: 0.8, fontFamily: 'monospace' }}>
                bal: {[500, 300, 200][i]}
              </div>
              <div style={{ fontSize: 10, opacity: 0.7, fontFamily: 'monospace' }}>
                owner: {letter}
              </div>
            </FlowNode>
          ))}
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}

/**
 * NftProductionDiagram - Getgems NFT production architecture
 */

export function NftProductionDiagram() {
  return (
    <DiagramContainer title="Архитектура Getgems NFT" color="purple">
      <FlowColumn gap={10}>
        <FlowNode variant="cluster" size="lg" style={{ width: '100%' }}>
          <div style={{ fontWeight: 600 }}>NFT Collection</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>Владелец: создатель | Хранит: метаданные, код NFT Item</div>
        </FlowNode>

        <Arrow direction="down" label="Деплоит через state_init" />

        <FlowRow gap={8}>
          {[
            { id: 1, owner: 'A', hasSale: true },
            { id: 2, owner: 'B', hasSale: false },
            { id: 3, owner: 'A', hasSale: false },
          ].map((item) => (
            <FlowNode key={item.id} variant="database" size="sm">
              <div style={{ fontWeight: 600, fontSize: 11 }}>Item {item.id}</div>
              <div style={{ fontSize: 10, opacity: 0.7 }}>own: {item.owner}</div>
            </FlowNode>
          ))}
        </FlowRow>

        <Arrow direction="down" />

        <FlowNode variant="app" size="md">
          <div style={{ fontWeight: 600 }}>NFT Sale (эскроу)</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace', textAlign: 'left', marginTop: 4 }}>
            <div>price: 10 TON | fee: 5% | royalty: 5%</div>
            <div>Владеет NFT на время продажи</div>
          </div>
        </FlowNode>

        <Arrow direction="down" />

        <FlowNode variant="service" size="sm">
          <div style={{ fontWeight: 600 }}>Marketplace</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>Координирует продажи</div>
        </FlowNode>
      </FlowColumn>
    </DiagramContainer>
  );
}
