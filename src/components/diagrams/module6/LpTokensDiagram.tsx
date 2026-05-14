/** @jsxImportSource solid-js */
/**
 * LpTokensDiagram - LP token distribution across users
 */

import { DiagramContainer } from '@primitives/DiagramContainer';

export function LpTokensDiagram() {
  return (
    <DiagramContainer title="Pool LP Token Distribution" color="emerald">
      <div style={{
        'font-family': 'monospace',
        'font-size': '12px',
        'line-height': '1.8',
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        'border-radius': '8px',
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ color: 'rgba(52, 211, 153, 0.9)', 'font-weight': '600' }}>Pool (USDT/TON)</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', 'padding-left': '16px' }}>├── LP Jetton Master</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', 'padding-left': '32px' }}>├── LP Wallet (User A) — доля 30%</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', 'padding-left': '32px' }}>├── LP Wallet (User B) — доля 50%</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', 'padding-left': '32px' }}>└── LP Wallet (User C) — доля 20%</div>
      </div>
    </DiagramContainer>
  );
}
