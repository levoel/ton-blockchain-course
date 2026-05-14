/** @jsxImportSource solid-js */
/**
 * IdentityLinkDiagram - Linking Telegram user_id to TON address
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function IdentityLinkDiagram() {
  return (
    <DiagramContainer title="Связка Telegram ↔ TON" color="amber">
      <div style={{
        'font-family': 'monospace',
        'font-size': '12px',
        'line-height': '2',
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        'border-radius': '8px',
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ color: 'rgba(255,255,255,0.7)' }}>1. Mini App запускается</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', 'padding-left': '16px' }}>└── initData содержит Telegram user_id</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', 'margin-top': '4px' }}>2. Пользователь подключает кошелёк через TON Connect</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', 'padding-left': '16px' }}>└── ton_proof подтверждает владение адресом</div>
        <div style={{ color: 'rgba(52, 211, 153, 0.9)', 'margin-top': '4px', 'font-weight': '600' }}>3. Backend связывает:</div>
        <div style={{ color: 'rgba(52, 211, 153, 0.7)', 'padding-left': '16px' }}>└── Telegram user_id ↔ TON address</div>
      </div>
    </DiagramContainer>
  );
}

/**
 * AuthFlowDiagram - Full auth flow: initData + ton_proof
 */

export function AuthFlowDiagram() {
  return (
    <DiagramContainer title="Поток аутентификации" color="purple">
      <FlowColumn gap={10}>
        <FlowRow gap={16}>
          <FlowNode variant="app" size="sm">Frontend (Mini App)</FlowNode>
          <FlowNode variant="security" size="sm">Backend</FlowNode>
        </FlowRow>
        <FlowRow gap={8}>
          <span style={{ 'font-size': '11px', color: 'rgba(255,255,255,0.6)', 'font-family': 'monospace' }}>initData →</span>
          <span style={{ 'font-size': '11px', color: 'rgba(255,255,255,0.4)' }}>validate HMAC (Telegram user)</span>
        </FlowRow>
        <FlowRow gap={8}>
          <span style={{ 'font-size': '11px', color: 'rgba(255,255,255,0.6)', 'font-family': 'monospace' }}>ton_proof →</span>
          <span style={{ 'font-size': '11px', color: 'rgba(255,255,255,0.4)' }}>verify Ed25519 (wallet ownership)</span>
        </FlowRow>
        <FlowRow gap={8}>
          <span style={{ 'font-size': '11px', color: 'rgba(52, 211, 153, 0.8)', 'font-family': 'monospace' }}>← session token</span>
          <span style={{ 'font-size': '11px', color: 'rgba(255,255,255,0.4)' }}>(user_id + address)</span>
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}
