/**
 * MessageRoutingDiagram - Async message flow visualization between contract actors
 *
 * Shows step-by-step how messages route between 3 actors in TON:
 * Wallet A -> DEX Router -> Jetton Wallet -> confirmation back.
 * Each step is a SEPARATE transaction (unlike Ethereum's atomic calls).
 */

import { useState } from 'react';
import { DiagramContainer } from '@primitives/DiagramContainer';
import { DiagramTooltip } from '@primitives/Tooltip';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { DataBox } from '@primitives/DataBox';
import { colors, glassStyle } from '@primitives/shared';

interface Step {
  id: number;
  label: string;
  description: string;
  from: number;
  to: number;
  messageType: string;
  value: string;
  bounce: string;
  transaction: string;
}

const ACTORS = [
  { name: 'Wallet A', role: 'Кошелёк пользователя. Инициирует транзакцию, подписывая external message.' },
  { name: 'DEX Router', role: 'Контракт маршрутизатора DEX. Обрабатывает swap-запросы и вычисляет обмен.' },
  { name: 'Jetton Wallet', role: 'Контракт кошелька Jetton (токена). Хранит баланс токенов пользователя.' },
];

const STEPS: Step[] = [
  {
    id: 1,
    label: 'Обмен 100 TON на USDT',
    description: 'Пользователь подписывает и отправляет external message в свой Wallet A с запросом на обмен.',
    from: -1,
    to: 0,
    messageType: 'external',
    value: '0 TON',
    bounce: 'нет',
    transaction: 'Транзакция 1',
  },
  {
    id: 2,
    label: 'swap(100 TON, USDT)',
    description: 'Wallet A создаёт и отправляет internal message к DEX Router с прикреплённым TON.',
    from: 0,
    to: 1,
    messageType: 'internal',
    value: '100 TON',
    bounce: 'да',
    transaction: 'Транзакция 2',
  },
  {
    id: 3,
    label: 'transfer(amount)',
    description: 'DEX Router вычисляет курс и отправляет internal message к Jetton Wallet для перевода токенов.',
    from: 1,
    to: 2,
    messageType: 'internal',
    value: '0.05 TON (gas)',
    bounce: 'да',
    transaction: 'Транзакция 3',
  },
  {
    id: 4,
    label: 'transfer_notification',
    description: 'Jetton Wallet подтверждает успешный перевод, отправляя уведомление обратно в Wallet A.',
    from: 2,
    to: 0,
    messageType: 'internal',
    value: '0.01 TON (gas)',
    bounce: 'нет',
    transaction: 'Транзакция 4',
  },
];

export function MessageRoutingDiagram() {
  const [step, setStep] = useState(0);

  const current = STEPS[step];

  const actorStyle = (index: number): React.CSSProperties => {
    const isFrom = current.from === index;
    const isTo = current.to === index;
    const isActive = isFrom || isTo;

    return {
      ...glassStyle,
      padding: '16px 20px',
      textAlign: 'center' as const,
      minWidth: '120px',
      flex: '1 1 0',
      border: `1px solid ${isActive ? colors.warning + '80' : colors.border}`,
      background: isActive ? `${colors.warning}15` : 'rgba(255, 255, 255, 0.03)',
      transition: 'all 300ms ease',
    };
  };

  const getArrowOpacity = (arrowIndex: number): number => {
    if (arrowIndex === step) return 1;
    if (arrowIndex < step) return 0.3;
    return 0.1;
  };

  return (
    <DiagramContainer title="Маршрутизация сообщений в TON" color="amber">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Actor nodes */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          {ACTORS.map((actor, i) => (
            <DiagramTooltip key={actor.name} content={actor.role}>
              <div style={actorStyle(i)}>
                <div style={{ fontSize: 13, fontWeight: 600, color: colors.text }}>
                  {actor.name}
                </div>
                <div style={{ fontSize: 10, color: colors.textMuted, marginTop: 4 }}>
                  Актор {i + 1}
                </div>
              </div>
            </DiagramTooltip>
          ))}
        </div>

        {/* Message flow arrows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {STEPS.map((s, i) => (
            <div
              key={s.id}
              style={{
                ...glassStyle,
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                opacity: getArrowOpacity(i),
                border: `1px solid ${i === step ? colors.warning + '60' : colors.border}`,
                background: i === step ? `${colors.warning}10` : 'rgba(255, 255, 255, 0.02)',
                transition: 'all 300ms ease',
              }}
            >
              <div style={{
                fontSize: 11,
                fontWeight: 700,
                color: i === step ? colors.warning : colors.textMuted,
                minWidth: 20,
              }}>
                {s.id}
              </div>
              <div style={{
                fontSize: 11,
                color: colors.textMuted,
                minWidth: 80,
              }}>
                {s.from === -1 ? 'Пользователь' : ACTORS[s.from]?.name}
              </div>
              <Arrow
                direction="right"
                style={{ opacity: i === step ? 1 : 0.4 }}
                color={i === step ? colors.warning : undefined}
              />
              <div style={{
                fontSize: 11,
                color: colors.textMuted,
                minWidth: 80,
              }}>
                {ACTORS[s.to]?.name}
              </div>
              <div style={{
                fontSize: 11,
                fontFamily: 'monospace',
                color: i === step ? colors.text : colors.textMuted,
                flex: 1,
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Current step details */}
        <div style={{
          ...glassStyle,
          padding: 14,
          border: `1px solid ${colors.warning}30`,
        }}>
          <div style={{
            fontSize: 11,
            color: colors.warning,
            marginBottom: 8,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontWeight: 600,
          }}>
            {current.transaction} — Шаг {step + 1} / {STEPS.length}
          </div>
          <div style={{ fontSize: 13, color: colors.text, lineHeight: 1.6, marginBottom: 12 }}>
            {current.description}
          </div>

          {/* Message properties */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <DataBox
              label="Тип сообщения"
              value={current.messageType}
              variant={current.messageType === 'external' ? 'highlight' : 'default'}
            />
            <DataBox
              label="Значение (value)"
              value={current.value}
            />
            <DataBox
              label="Bounce"
              value={current.bounce}
            />
          </div>
        </div>

        {/* Key insight */}
        <div style={{
          fontSize: 11,
          color: colors.accent,
          textAlign: 'center',
          lineHeight: 1.5,
          padding: '8px 12px',
          ...glassStyle,
          border: `1px solid ${colors.accent}20`,
        }}>
          Каждое сообщение — это отдельная транзакция в отдельном блоке (возможно, в другом шарде).
          В отличие от Ethereum, выполнение НЕ атомарно.
        </div>

        {/* Step controls */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            style={{
              ...glassStyle,
              padding: '8px 20px',
              cursor: step === 0 ? 'not-allowed' : 'pointer',
              fontSize: 13,
              color: step === 0 ? colors.textMuted : colors.text,
              opacity: step === 0 ? 0.5 : 1,
              border: `1px solid ${colors.border}`,
            }}
          >
            Назад
          </button>
          <span style={{ fontSize: 12, color: colors.textMuted, fontFamily: 'monospace' }}>
            Шаг {step + 1} / {STEPS.length}
          </span>
          <button
            onClick={() => setStep(Math.min(STEPS.length - 1, step + 1))}
            disabled={step === STEPS.length - 1}
            style={{
              ...glassStyle,
              padding: '8px 20px',
              cursor: step === STEPS.length - 1 ? 'not-allowed' : 'pointer',
              fontSize: 13,
              color: step === STEPS.length - 1 ? colors.textMuted : colors.text,
              opacity: step === STEPS.length - 1 ? 0.5 : 1,
              border: `1px solid ${colors.border}`,
            }}
          >
            Далее
          </button>
        </div>
      </div>
    </DiagramContainer>
  );
}
