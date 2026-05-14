/** @jsxImportSource solid-js */
/**
 * EvaaArchitectureDiagram - EVAA contract architecture tree
 */

import { DiagramContainer } from '@primitives/DiagramContainer';

export function EvaaArchitectureDiagram() {
  return (
    <DiagramContainer title="Архитектура EVAA Protocol" color="purple">
      <div style={{
        'font-family': 'monospace',
        'font-size': '12px',
        'line-height': '1.8',
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        'border-radius': '8px',
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ color: 'rgba(167, 139, 250, 0.9)', 'font-weight': '600' }}>EVAA Protocol</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', 'padding-left': '16px' }}>├── Main Pool Contract (координация)</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', 'padding-left': '16px' }}>├── Price Oracle (on-chain цены)</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', 'padding-left': '16px' }}>├── Supply/Borrow позиции (per-user контракты)</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', 'padding-left': '32px' }}>├── Position (User A) — залог + долг</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', 'padding-left': '32px' }}>├── Position (User B) — залог + долг</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', 'padding-left': '32px' }}>└── ...</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', 'padding-left': '16px' }}>└── aToken Jetton Master (receipt-токены)</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', 'padding-left': '32px' }}>    ├── aUSDT Wallet (User A)</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', 'padding-left': '32px' }}>    ├── aUSDT Wallet (User B)</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', 'padding-left': '32px' }}>    └── ...</div>
      </div>
    </DiagramContainer>
  );
}
