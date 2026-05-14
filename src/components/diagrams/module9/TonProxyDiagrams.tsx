/** @jsxImportSource solid-js */
/**
 * TON Proxy / Sites / ADNL diagrams
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function IpVsAdnlDiagram() {
  return (
    <DiagramContainer title="Традиционный интернет vs ADNL" color="blue">
      <FlowRow gap={24}>
        <FlowNode variant="app" size="lg">
          <div style={{ 'font-weight': '600', 'margin-bottom': '4px' }}>Интернет</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>IP-адрес</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>185.86.x.x</div>
          <div style={{ 'font-size': '10px', opacity: '0.5', 'margin-top': '4px' }}>Виден всем</div>
        </FlowNode>
        <FlowNode variant="security" size="lg">
          <div style={{ 'font-weight': '600', 'margin-bottom': '4px' }}>ADNL</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>ADNL-адрес</div>
          <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace' }}>a7f3b2c1...</div>
          <div style={{ 'font-size': '11px', opacity: '0.7' }}>(256 бит)</div>
          <div style={{ 'font-size': '10px', opacity: '0.5', 'margin-top': '4px' }}>IP скрыт</div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}

export function ProtocolStackDiagram() {
  const layers = [
    { name: 'TON DNS  │  TON Storage  │  TON Sites', desc: 'Сервисы', variant: 'service' as const },
    { name: 'RLDP (Reliable Large Datagram Protocol)', desc: 'Надёжная передача', variant: 'connector' as const },
    { name: 'DHT (Distributed Hash Table)', desc: 'Обнаружение узлов', variant: 'compute' as const },
    { name: 'ADNL (Abstract Datagram Network Layer)', desc: 'Базовый транспорт', variant: 'security' as const },
    { name: 'UDP', desc: 'Обычный интернет', variant: 'storage' as const },
  ];

  return (
    <DiagramContainer title="Стек протоколов TON" color="purple">
      <FlowColumn gap={4}>
        {layers.map((layer) => (
          <FlowNode variant={layer.variant} size="md" style={{ width: '100%', 'text-align': 'left' }}>
            <div style={{ display: 'flex', 'justify-content': 'space-between' }}>
              <span style={{ 'font-family': 'monospace', 'font-size': '12px' }}>{layer.name}</span>
              <span style={{ 'font-size': '11px', opacity: '0.6' }}>{layer.desc}</span>
            </div>
          </FlowNode>
        ))}
      </FlowColumn>
    </DiagramContainer>
  );
}

export function TonProxyFlowDiagram() {
  return (
    <DiagramContainer title="Доступ к .ton сайту через TON Proxy" color="emerald">
      <FlowRow gap={12}>
        <FlowNode variant="app" size="sm">
          <div style={{ 'font-weight': '600', 'font-size': '11px' }}>Браузер</div>
          <div style={{ 'font-size': '10px', opacity: '0.7' }}>пользователя</div>
        </FlowNode>
        <Arrow direction="right" label="HTTP" />
        <FlowNode variant="connector" size="sm">
          <div style={{ 'font-weight': '600', 'font-size': '11px' }}>TON Proxy</div>
          <div style={{ 'font-size': '10px', opacity: '0.7' }}>1. DNS .ton</div>
          <div style={{ 'font-size': '10px', opacity: '0.7' }}>2. ADNL</div>
          <div style={{ 'font-size': '10px', opacity: '0.7' }}>3. RLDP</div>
        </FlowNode>
        <Arrow direction="right" label="ADNL" />
        <FlowNode variant="service" size="sm">
          <div style={{ 'font-weight': '600', 'font-size': '11px' }}>TON Site</div>
          <div style={{ 'font-size': '10px', opacity: '0.7' }}>(ADNL-сервер)</div>
        </FlowNode>
      </FlowRow>
    </DiagramContainer>
  );
}

export function DomainResolutionDiagram() {
  return (
    <DiagramContainer title="Путь от домена до контента" color="amber">
      <FlowColumn gap={10}>
        <FlowNode variant="database" size="sm">alice.ton</FlowNode>
        <Arrow direction="down" label="1. TON DNS resolve" />
        <FlowNode variant="security" size="sm">
          <div style={{ 'font-family': 'monospace', 'font-size': '11px' }}>ADNL-адрес: a7f3b2c1d4e5...</div>
        </FlowNode>
        <Arrow direction="down" label="2. DHT lookup: ADNL → IP" />
        <FlowNode variant="storage" size="sm">Storage Node / Site Server</FlowNode>
        <Arrow direction="down" label="3. RLDP: HTTP-like запрос через ADNL" />
        <FlowNode variant="connector" size="sm">HTML / CSS / JS контент</FlowNode>
      </FlowColumn>
    </DiagramContainer>
  );
}

export function TonServicesStackDiagram() {
  return (
    <DiagramContainer title="Единый стек TON Services" color="blue">
      <FlowColumn gap={12}>
        <FlowRow gap={12}>
          <FlowNode variant="service" size="md">
            <div style={{ 'font-weight': '600' }}>TON DNS</div>
            <div style={{ 'font-size': '11px', opacity: '0.7' }}>.ton домены как NFT</div>
          </FlowNode>
          <FlowNode variant="storage" size="md">
            <div style={{ 'font-weight': '600' }}>TON Storage</div>
            <div style={{ 'font-size': '11px', opacity: '0.7' }}>Файлы по Bag ID</div>
          </FlowNode>
          <FlowNode variant="compute" size="md">
            <div style={{ 'font-weight': '600' }}>TON Sites</div>
            <div style={{ 'font-size': '11px', opacity: '0.7' }}>Сайты на ADNL-сети</div>
          </FlowNode>
        </FlowRow>

        <Arrow direction="down" />

        <FlowNode variant="security" size="lg" style={{ width: '100%' }}>
          <div style={{ 'font-weight': '600' }}>ADNL</div>
          <div style={{ 'font-size': '11px', opacity: '0.7' }}>Шифрование · Адресация · Транспорт</div>
        </FlowNode>
      </FlowColumn>
    </DiagramContainer>
  );
}
