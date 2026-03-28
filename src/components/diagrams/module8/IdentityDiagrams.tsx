/**
 * IdentityLinkDiagram - Linking Telegram user_id to TON address
 */

import { DiagramContainer } from '@primitives/DiagramContainer';

export function IdentityLinkDiagram() {
  return (
    <DiagramContainer title="Связка Telegram ↔ TON" color="amber">
      <div style={{
        fontFamily: 'monospace',
        fontSize: 12,
        lineHeight: 2,
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ color: 'rgba(255,255,255,0.7)' }}>1. Mini App запускается</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', paddingLeft: 16 }}>└── initData содержит Telegram user_id</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>2. Пользователь подключает кошелёк через TON Connect</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', paddingLeft: 16 }}>└── ton_proof подтверждает владение адресом</div>
        <div style={{ color: 'rgba(52, 211, 153, 0.9)', marginTop: 4, fontWeight: 600 }}>3. Backend связывает:</div>
        <div style={{ color: 'rgba(52, 211, 153, 0.7)', paddingLeft: 16 }}>└── Telegram user_id ↔ TON address</div>
      </div>
    </DiagramContainer>
  );
}

/**
 * AuthFlowDiagram - Full auth flow: initData + ton_proof
 */

import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function AuthFlowDiagram() {
  return (
    <DiagramContainer title="Поток аутентификации" color="purple">
      <FlowColumn gap={10}>
        <FlowRow gap={16}>
          <FlowNode variant="app" size="sm">Frontend (Mini App)</FlowNode>
          <FlowNode variant="security" size="sm">Backend</FlowNode>
        </FlowRow>
        <FlowRow gap={8}>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontFamily: 'monospace' }}>initData →</span>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>validate HMAC (Telegram user)</span>
        </FlowRow>
        <FlowRow gap={8}>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontFamily: 'monospace' }}>ton_proof →</span>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>verify Ed25519 (wallet ownership)</span>
        </FlowRow>
        <FlowRow gap={8}>
          <span style={{ fontSize: 11, color: 'rgba(52, 211, 153, 0.8)', fontFamily: 'monospace' }}>← session token</span>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>(user_id + address)</span>
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}
