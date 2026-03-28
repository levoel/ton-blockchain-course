/**
 * Payment channel diagrams
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function OnchainVsChannelDiagram() {
  return (
    <DiagramContainer title="Обычные транзакции vs Платёжный канал" color="amber">
      <FlowRow gap={24} align="start">
        <FlowColumn gap={6} style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(244, 63, 94, 0.8)', textAlign: 'center' }}>
            Обычные (5 транзакций = 5x газ)
          </div>
          <div style={{
            fontFamily: 'monospace', fontSize: 11, lineHeight: 1.6,
            color: 'rgba(255,255,255,0.6)', padding: '8px 12px',
            background: 'rgba(255,255,255,0.03)', borderRadius: 8,
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div>Алиса ──tx1──► Боб (on-chain)</div>
            <div>Алиса ──tx2──► Боб (on-chain)</div>
            <div>Алиса ──tx3──► Боб (on-chain)</div>
            <div>Боб ──tx4──► Алиса (on-chain)</div>
            <div>Алиса ──tx5──► Боб (on-chain)</div>
          </div>
        </FlowColumn>

        <FlowColumn gap={6} style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(52, 211, 153, 0.8)', textAlign: 'center' }}>
            Канал (2 транзакции = 2x газ)
          </div>
          <div style={{
            fontFamily: 'monospace', fontSize: 11, lineHeight: 1.6,
            color: 'rgba(255,255,255,0.6)', padding: '8px 12px',
            background: 'rgba(255,255,255,0.03)', borderRadius: 8,
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{ color: 'rgba(245, 158, 11, 0.8)' }}>открытие канала (on-chain)</div>
            <div>←── update 1 ──► (off-chain)</div>
            <div>←── update 2 ──► (off-chain)</div>
            <div>←── update 3 ──► (off-chain)</div>
            <div>←── update N ──► (off-chain)</div>
            <div style={{ color: 'rgba(245, 158, 11, 0.8)' }}>закрытие канала (on-chain)</div>
          </div>
        </FlowColumn>
      </FlowRow>
    </DiagramContainer>
  );
}

export function SemiChannelDiagram() {
  return (
    <DiagramContainer title="Структура платёжного канала" color="blue">
      <FlowNode variant="cluster" size="lg" style={{ width: '100%' }}>
        <div style={{ fontWeight: 600, marginBottom: 10 }}>Payment Channel</div>
        <FlowColumn gap={8}>
          <FlowNode variant="connector" size="md" style={{ width: '100%' }}>
            <div style={{ fontWeight: 600, fontSize: 12 }}>Semi-channel A → B</div>
            <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace', textAlign: 'left', marginTop: 4 }}>
              <div>seqno: 5</div>
              <div>sent: 15 TON</div>
              <div>{'conditional: {...}'}</div>
            </div>
          </FlowNode>
          <FlowNode variant="connector" size="md" style={{ width: '100%' }}>
            <div style={{ fontWeight: 600, fontSize: 12 }}>Semi-channel B → A</div>
            <div style={{ fontSize: 11, opacity: 0.8, fontFamily: 'monospace', textAlign: 'left', marginTop: 4 }}>
              <div>seqno: 3</div>
              <div>sent: 8 TON</div>
              <div>{'conditional: {...}'}</div>
            </div>
          </FlowNode>
        </FlowColumn>
        <div style={{
          marginTop: 8, paddingTop: 8,
          borderTop: '1px solid rgba(255,255,255,0.15)',
          fontSize: 11, color: 'rgba(255,255,255,0.6)', fontFamily: 'monospace',
        }}>
          Итог: Алиса отправила 15, получила 8<br />
          Нетто: Алиса → Боб = 7 TON
        </div>
      </FlowNode>
    </DiagramContainer>
  );
}

export function ChannelLifecycleDiagram() {
  const phases = [
    { label: '1. FUND', desc: 'Депозит средств обеими сторонами', note: '(on-chain tx)', variant: 'storage' as const },
    { label: '2. INIT', desc: 'Инициализация канала с начальным распределением', note: '(on-chain tx)', variant: 'connector' as const },
    { label: '3. USE', desc: 'Off-chain обмен подписанными обновлениями', note: '(off-chain)', variant: 'compute' as const },
    { label: '4. CLOSE', desc: 'Кооперативное или некооперативное закрытие', note: '(on-chain tx)', variant: 'app' as const },
  ];

  return (
    <DiagramContainer title="Жизненный цикл платёжного канала" color="emerald">
      <FlowRow gap={8}>
        {phases.map((phase, i) => (
          <FlowRow key={phase.label} gap={6}>
            <FlowNode variant={phase.variant} size="sm">
              <div style={{ fontWeight: 600, fontSize: 11 }}>{phase.label}</div>
              <div style={{ fontSize: 10, opacity: 0.7, lineHeight: 1.4, marginTop: 2 }}>{phase.desc}</div>
              <div style={{ fontSize: 9, opacity: 0.5, marginTop: 2 }}>{phase.note}</div>
            </FlowNode>
            {i < phases.length - 1 && <Arrow direction="right" />}
          </FlowRow>
        ))}
      </FlowRow>
    </DiagramContainer>
  );
}

export function CooperativeCloseDiagram() {
  return (
    <DiagramContainer title="Кооперативное закрытие" color="emerald">
      <FlowColumn gap={8}>
        <FlowRow gap={32}>
          <FlowNode variant="app" size="sm">Алиса</FlowNode>
          <FlowNode variant="app" size="sm">Боб</FlowNode>
        </FlowRow>
        <div style={{
          fontFamily: 'monospace', fontSize: 11, lineHeight: 1.8,
          color: 'rgba(255,255,255,0.6)', padding: '8px 12px',
          background: 'rgba(255,255,255,0.03)', borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center',
        }}>
          <div>"Давай закроем: тебе 57, мне 43" →</div>
          <div>← "Согласен"</div>
          <div style={{ marginTop: 4, color: 'rgba(52, 211, 153, 0.8)' }}>
            cooperative_close (подписан обоими)
          </div>
        </div>
        <Arrow direction="down" label="Контракт" />
        <FlowRow gap={16}>
          <FlowNode variant="connector" size="sm">Алиса ← 43 TON</FlowNode>
          <FlowNode variant="connector" size="sm">Боб ← 57 TON</FlowNode>
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}

export function UncooperativeCloseDiagram() {
  return (
    <DiagramContainer title="Некооперативное закрытие и оспаривание" color="rose">
      <FlowColumn gap={6}>
        <FlowRow gap={16}>
          <FlowNode variant="app" size="sm">Алиса</FlowNode>
          <FlowNode variant="service" size="sm">Контракт</FlowNode>
          <FlowNode variant="app" size="sm">Боб</FlowNode>
        </FlowRow>
        <div style={{
          fontFamily: 'monospace', fontSize: 11, lineHeight: 1.8,
          color: 'rgba(255,255,255,0.6)', padding: '8px 12px',
          background: 'rgba(255,255,255,0.03)', borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div>Алиса → start_uncooperative_close (states A5, B3)</div>
          <div style={{ color: 'rgba(245, 158, 11, 0.7)' }}>Карантин (grace period)...</div>
          <div>Боб → challenge: state B4 (более свежий!)</div>
          <div style={{ color: 'rgba(255,255,255,0.5)' }}>Обновление состояния → Таймаут → settle_conditionals</div>
          <div style={{ marginTop: 4, color: 'rgba(52, 211, 153, 0.8)' }}>
            Финальное распределение: Алиса ← 41 TON | Боб ← 59 TON
          </div>
        </div>
      </FlowColumn>
    </DiagramContainer>
  );
}
