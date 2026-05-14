/** @jsxImportSource solid-js */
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
        <FlowColumn gap={6} style={{ flex: '1' }}>
          <div style={{ 'font-size': '12px', 'font-weight': '600', color: 'rgba(244, 63, 94, 0.8)', 'text-align': 'center' }}>
            Обычные (5 транзакций = 5x газ)
          </div>
          <div style={{
            'font-family': 'monospace', 'font-size': '11px', 'line-height': '1.6',
            color: 'rgba(255,255,255,0.6)', padding: '8px 12px',
            background: 'rgba(255,255,255,0.03)', 'border-radius': '8px',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div>Алиса ──tx1──► Боб (on-chain)</div>
            <div>Алиса ──tx2──► Боб (on-chain)</div>
            <div>Алиса ──tx3──► Боб (on-chain)</div>
            <div>Боб ──tx4──► Алиса (on-chain)</div>
            <div>Алиса ──tx5──► Боб (on-chain)</div>
          </div>
        </FlowColumn>

        <FlowColumn gap={6} style={{ flex: '1' }}>
          <div style={{ 'font-size': '12px', 'font-weight': '600', color: 'rgba(52, 211, 153, 0.8)', 'text-align': 'center' }}>
            Канал (2 транзакции = 2x газ)
          </div>
          <div style={{
            'font-family': 'monospace', 'font-size': '11px', 'line-height': '1.6',
            color: 'rgba(255,255,255,0.6)', padding: '8px 12px',
            background: 'rgba(255,255,255,0.03)', 'border-radius': '8px',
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
        <div style={{ 'font-weight': '600', 'margin-bottom': '10px' }}>Payment Channel</div>
        <FlowColumn gap={8}>
          <FlowNode variant="connector" size="md" style={{ width: '100%' }}>
            <div style={{ 'font-weight': '600', 'font-size': '12px' }}>Semi-channel A → B</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace', 'text-align': 'left', 'margin-top': '4px' }}>
              <div>seqno: 5</div>
              <div>sent: 15 TON</div>
              <div>{'conditional: {...}'}</div>
            </div>
          </FlowNode>
          <FlowNode variant="connector" size="md" style={{ width: '100%' }}>
            <div style={{ 'font-weight': '600', 'font-size': '12px' }}>Semi-channel B → A</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'font-family': 'monospace', 'text-align': 'left', 'margin-top': '4px' }}>
              <div>seqno: 3</div>
              <div>sent: 8 TON</div>
              <div>{'conditional: {...}'}</div>
            </div>
          </FlowNode>
        </FlowColumn>
        <div style={{
          'margin-top': '8px', 'padding-top': '8px',
          'border-top': '1px solid rgba(255,255,255,0.15)',
          'font-size': '11px', color: 'rgba(255,255,255,0.6)', 'font-family': 'monospace',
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
          <FlowRow gap={6}>
            <FlowNode variant={phase.variant} size="sm">
              <div style={{ 'font-weight': '600', 'font-size': '11px' }}>{phase.label}</div>
              <div style={{ 'font-size': '10px', opacity: '0.7', 'line-height': '1.4', 'margin-top': '2px' }}>{phase.desc}</div>
              <div style={{ 'font-size': '9px', opacity: '0.5', 'margin-top': '2px' }}>{phase.note}</div>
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
          'font-family': 'monospace', 'font-size': '11px', 'line-height': '1.8',
          color: 'rgba(255,255,255,0.6)', padding: '8px 12px',
          background: 'rgba(255,255,255,0.03)', 'border-radius': '8px',
          border: '1px solid rgba(255,255,255,0.08)', 'text-align': 'center',
        }}>
          <div>"Давай закроем: тебе 57, мне 43" →</div>
          <div>← "Согласен"</div>
          <div style={{ 'margin-top': '4px', color: 'rgba(52, 211, 153, 0.8)' }}>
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
          'font-family': 'monospace', 'font-size': '11px', 'line-height': '1.8',
          color: 'rgba(255,255,255,0.6)', padding: '8px 12px',
          background: 'rgba(255,255,255,0.03)', 'border-radius': '8px',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div>Алиса → start_uncooperative_close (states A5, B3)</div>
          <div style={{ color: 'rgba(245, 158, 11, 0.7)' }}>Карантин (grace period)...</div>
          <div>Боб → challenge: state B4 (более свежий!)</div>
          <div style={{ color: 'rgba(255,255,255,0.5)' }}>Обновление состояния → Таймаут → settle_conditionals</div>
          <div style={{ 'margin-top': '4px', color: 'rgba(52, 211, 153, 0.8)' }}>
            Финальное распределение: Алиса ← 41 TON | Боб ← 59 TON
          </div>
        </div>
      </FlowColumn>
    </DiagramContainer>
  );
}
