/**
 * EvaaArchitectureDiagram - EVAA contract architecture tree
 */

import { DiagramContainer } from '@primitives/DiagramContainer';

export function EvaaArchitectureDiagram() {
  return (
    <DiagramContainer title="Архитектура EVAA Protocol" color="purple">
      <div style={{
        fontFamily: 'monospace',
        fontSize: 12,
        lineHeight: 1.8,
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ color: 'rgba(167, 139, 250, 0.9)', fontWeight: 600 }}>EVAA Protocol</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', paddingLeft: 16 }}>├── Main Pool Contract (координация)</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', paddingLeft: 16 }}>├── Price Oracle (on-chain цены)</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', paddingLeft: 16 }}>├── Supply/Borrow позиции (per-user контракты)</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', paddingLeft: 32 }}>├── Position (User A) — залог + долг</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', paddingLeft: 32 }}>├── Position (User B) — залог + долг</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', paddingLeft: 32 }}>└── ...</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', paddingLeft: 16 }}>└── aToken Jetton Master (receipt-токены)</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', paddingLeft: 32 }}>    ├── aUSDT Wallet (User A)</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', paddingLeft: 32 }}>    ├── aUSDT Wallet (User B)</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', paddingLeft: 32 }}>    └── ...</div>
      </div>
    </DiagramContainer>
  );
}
