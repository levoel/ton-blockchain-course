/**
 * GetgemsMarketplaceDiagram - Getgems marketplace architecture
 */

import { DiagramContainer } from '@primitives/DiagramContainer';

const lines = [
  { text: 'Getgems Marketplace (протокол)', bold: true },
  { text: 'NftSale (фиксированная цена)', indent: 1 },
  { text: 'Sale #1: Cat #42 за 10 TON', indent: 2 },
  { text: 'Sale #2: Cat #99 за 25 TON', indent: 2 },
  { text: 'Sale #N: ...', indent: 2 },
  { text: 'NftAuction (аукцион)', indent: 1 },
  { text: 'Auction #1: Rare Cat, мин. 50 TON', indent: 2 },
  { text: 'Auction #N: ...', indent: 2 },
  { text: 'Каждый Sale/Auction — отдельный контракт', indent: 1, dim: true },
];

export function GetgemsMarketplaceDiagram() {
  return (
    <DiagramContainer title="Getgems Marketplace" color="rose">
      <div style={{
        fontFamily: 'monospace',
        fontSize: 12,
        lineHeight: 1.8,
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        {lines.map((line, i) => (
          <div key={i} style={{
            paddingLeft: (line.indent || 0) * 16,
            color: line.bold ? 'rgba(244, 114, 182, 0.9)' : line.dim ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.7)',
            fontWeight: line.bold ? 600 : 400,
          }}>
            {line.indent ? (i < lines.length - 1 && (lines[i + 1]?.indent || 0) >= (line.indent || 0) ? '├── ' : '└── ') : ''}
            {line.text}
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}
