/**
 * RoyaltyDiagram - NFT royalty params and distribution
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowColumn } from '@primitives/FlowColumn';

export function RoyaltyParamsDiagram() {
  return (
    <DiagramContainer title="Параметры royalty" color="amber">
      <div style={{
        fontFamily: 'monospace',
        fontSize: 12,
        lineHeight: 1.8,
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ color: 'rgba(255,255,255,0.7)' }}>Collection хранит royalty_params:</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', paddingLeft: 16 }}>├── royalty_factor: 5   (5%)</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', paddingLeft: 16 }}>├── royalty_base: 100</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', paddingLeft: 16 }}>└── royalty_destination: 0xCreator...</div>
      </div>
    </DiagramContainer>
  );
}

export function RoyaltyDistributionDiagram() {
  const rows = [
    { label: 'Продавцу:', value: '92.5 TON', note: '(100 - 5% royalty - 2.5% комиссия)' },
    { label: 'Автору:', value: '5.0 TON', note: '(royalty 5%)' },
    { label: 'Маркетплейсу:', value: '2.5 TON', note: '(комиссия 2.5%)' },
    { label: 'Итого:', value: '100.0 TON', bold: true },
  ];

  return (
    <DiagramContainer title="Продажа NFT за 100 TON" color="emerald">
      <div style={{
        fontFamily: 'monospace',
        fontSize: 12,
        lineHeight: 1.8,
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        {rows.map((row, i) => (
          <div key={i} style={{
            display: 'flex',
            gap: 8,
            color: row.bold ? 'rgba(52, 211, 153, 0.9)' : 'rgba(255,255,255,0.7)',
            fontWeight: row.bold ? 600 : 400,
          }}>
            <span>{i < rows.length - 1 ? '├── ' : '└── '}</span>
            <span style={{ minWidth: 120 }}>{row.label}</span>
            <span style={{ color: 'rgba(245, 158, 11, 0.8)' }}>{row.value}</span>
            {row.note && <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>{row.note}</span>}
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}
