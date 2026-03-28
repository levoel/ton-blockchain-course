/**
 * LpTokensDiagram - LP token distribution across users
 */

import { DiagramContainer } from '@primitives/DiagramContainer';

export function LpTokensDiagram() {
  return (
    <DiagramContainer title="Pool LP Token Distribution" color="emerald">
      <div style={{
        fontFamily: 'monospace',
        fontSize: 12,
        lineHeight: 1.8,
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ color: 'rgba(52, 211, 153, 0.9)', fontWeight: 600 }}>Pool (USDT/TON)</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', paddingLeft: 16 }}>├── LP Jetton Master</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', paddingLeft: 32 }}>├── LP Wallet (User A) — доля 30%</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', paddingLeft: 32 }}>├── LP Wallet (User B) — доля 50%</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', paddingLeft: 32 }}>└── LP Wallet (User C) — доля 20%</div>
      </div>
    </DiagramContainer>
  );
}
