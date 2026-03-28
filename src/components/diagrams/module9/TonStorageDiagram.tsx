/**
 * TonStorageDiagram - Upload / download flow
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function TonStorageFlowDiagram() {
  return (
    <DiagramContainer title="TON Storage: загрузка и скачивание" color="blue">
      <FlowRow gap={32} align="start">
        <FlowColumn gap={10} style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(96, 165, 250, 0.9)', textAlign: 'center' }}>
            Загрузка (upload)
          </div>
          <FlowNode variant="app" size="sm">
            <div style={{ fontWeight: 600, fontSize: 11 }}>Владелец файла</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>1. Создаёт torrent description</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>2. Bag ID = SHA256(description)</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>3. Разбивает на pieces</div>
          </FlowNode>
          <Arrow direction="down" label="ADNL + DHT" />
          <FlowNode variant="storage" size="sm">
            <div style={{ fontWeight: 600, fontSize: 11 }}>TON DHT</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>Bag ID → [Node1, Node2, ...]</div>
          </FlowNode>
        </FlowColumn>

        <FlowColumn gap={10} style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(52, 211, 153, 0.9)', textAlign: 'center' }}>
            Скачивание (download)
          </div>
          <FlowNode variant="app" size="sm">
            <div style={{ fontWeight: 600, fontSize: 11 }}>Клиент</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>1. Знает Bag ID</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>2. Запрашивает DHT</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>3. Получает ADNL-адреса</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>4. Скачивает по ADNL/RLDP</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>5. Собирает файл из pieces</div>
          </FlowNode>
        </FlowColumn>
      </FlowRow>
    </DiagramContainer>
  );
}

/**
 * NftStorageDiagram - NFT content stored via TON Storage
 */

export function NftStorageDiagram() {
  return (
    <DiagramContainer title="NFT контент через TON Storage" color="emerald">
      <FlowColumn gap={8}>
        <FlowNode variant="database" size="md">
          <div style={{ fontWeight: 600 }}>NFT Item</div>
          <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace', marginTop: 4 }}>
            content_url = "tonstorage://a7f3b2c1..."
          </div>
          <div style={{ fontSize: 10, opacity: 0.5 }}>Bag ID в TON Storage</div>
        </FlowNode>
        <Arrow direction="down" label="При отображении NFT" />
        <div style={{
          fontSize: 11,
          color: 'rgba(255,255,255,0.6)',
          fontFamily: 'monospace',
          lineHeight: 1.8,
          padding: '8px 12px',
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div>1. Извлечь Bag ID из content_url</div>
          <div>2. Запросить DHT для получения Storage Nodes</div>
          <div>3. Скачать изображение/метаданные через ADNL</div>
        </div>
      </FlowColumn>
    </DiagramContainer>
  );
}
