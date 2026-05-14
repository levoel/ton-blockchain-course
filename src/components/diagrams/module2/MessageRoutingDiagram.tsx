/** @jsxImportSource solid-js */
/**
 * MessageRoutingDiagram - Async message flow visualization between contract actors
 *
 * Shows step-by-step how messages route between 3 actors in TON:
 * Wallet A -> DEX Router -> Jetton Wallet -> confirmation back.
 * Each step is a SEPARATE transaction (unlike Ethereum's atomic calls).
 */

import { createSignal, type JSX } from 'solid-js';
import { DiagramContainer } from '@primitives/DiagramContainer';
import { DiagramTooltip } from '@primitives/Tooltip';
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
  const [step, setStep] = createSignal(0);

  const current = () => STEPS[step()];

  const actorStyle = (index: number): JSX.CSSProperties => {
    const isFrom = current().from === index;
    const isTo = current().to === index;
    const isActive = isFrom || isTo;

    return {
      ...glassStyle,
      padding: '16px 20px',
      'text-align': 'center',
      'min-width': '120px',
      flex: '1 1 0',
      border: `1px solid ${isActive ? colors.warning + '80' : colors.border}`,
      background: isActive ? `${colors.warning}15` : 'rgba(255, 255, 255, 0.03)',
      transition: 'all 300ms ease',
    };
  };

  const getArrowOpacity = (arrowIndex: number): number => {
    if (arrowIndex === step()) return 1;
    if (arrowIndex < step()) return 0.3;
    return 0.1;
  };

  return (
    <DiagramContainer title="Маршрутизация сообщений в TON" color="amber">
      <div style={{ display: 'flex', 'flex-direction': 'column', gap: '16px' }}>
        {/* Actor nodes */}
        <div style={{ display: 'flex', gap: '12px', 'flex-wrap': 'wrap', 'justify-content': 'center' }}>
          {ACTORS.map((actor, i) => (
            <DiagramTooltip content={actor.role}>
              <div style={actorStyle(i)}>
                <div style={{ 'font-size': '13px', 'font-weight': '600', color: colors.text }}>
                  {actor.name}
                </div>
                <div style={{ 'font-size': '10px', color: colors.textMuted, 'margin-top': '4px' }}>
                  Актор {i + 1}
                </div>
              </div>
            </DiagramTooltip>
          ))}
        </div>

        {/* Message flow arrows */}
        <div style={{ display: 'flex', 'flex-direction': 'column', gap: '8px' }}>
          {STEPS.map((s, i) => (
            <div
              style={{
                ...glassStyle,
                padding: '10px 14px',
                display: 'flex',
                'align-items': 'center',
                gap: '10px',
                opacity: getArrowOpacity(i),
                border: `1px solid ${i === step() ? colors.warning + '60' : colors.border}`,
                background: i === step() ? `${colors.warning}10` : 'rgba(255, 255, 255, 0.02)',
                transition: 'all 300ms ease',
              }}
            >
              <div style={{
                'font-size': '11px',
                'font-weight': '700',
                color: i === step() ? colors.warning : colors.textMuted,
                'min-width': '20px',
              }}>
                {s.id}
              </div>
              <div style={{
                'font-size': '11px',
                color: colors.textMuted,
                'min-width': '80px',
              }}>
                {s.from === -1 ? 'Пользователь' : ACTORS[s.from]?.name}
              </div>
              <Arrow
                direction="right"
                style={{ opacity: i === step() ? 1 : 0.4 }}
                color={i === step() ? colors.warning : undefined}
              />
              <div style={{
                'font-size': '11px',
                color: colors.textMuted,
                'min-width': '80px',
              }}>
                {ACTORS[s.to]?.name}
              </div>
              <div style={{
                'font-size': '11px',
                'font-family': 'monospace',
                color: i === step() ? colors.text : colors.textMuted,
                flex: '1',
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Current step details */}
        <div style={{
          ...glassStyle,
          padding: '14px',
          border: `1px solid ${colors.warning}30`,
        }}>
          <div style={{
            'font-size': '11px',
            color: colors.warning,
            'margin-bottom': '8px',
            'text-transform': 'uppercase',
            'letter-spacing': '0.05em',
            'font-weight': '600',
          }}>
            {current().transaction} — Шаг {step() + 1} / {STEPS.length}
          </div>
          <div style={{ 'font-size': '13px', color: colors.text, 'line-height': '1.6', 'margin-bottom': '12px' }}>
            {current().description}
          </div>

          {/* Message properties */}
          <div style={{ display: 'flex', gap: '8px', 'flex-wrap': 'wrap' }}>
            <DataBox
              label="Тип сообщения"
              value={current().messageType}
              variant={current().messageType === 'external' ? 'highlight' : 'default'}
            />
            <DataBox
              label="Значение (value)"
              value={current().value}
            />
            <DataBox
              label="Bounce"
              value={current().bounce}
            />
          </div>
        </div>

        {/* Key insight */}
        <div style={{
          'font-size': '11px',
          color: colors.accent,
          'text-align': 'center',
          'line-height': '1.5',
          padding: '8px 12px',
          ...glassStyle,
          border: `1px solid ${colors.accent}20`,
        }}>
          Каждое сообщение — это отдельная транзакция в отдельном блоке (возможно, в другом шарде).
          В отличие от Ethereum, выполнение НЕ атомарно.
        </div>

        {/* Step controls */}
        <div style={{ display: 'flex', 'justify-content': 'center', 'align-items': 'center', gap: '12px' }}>
          <button
            onClick={() => setStep(Math.max(0, step() - 1))}
            disabled={step() === 0}
            style={{
              ...glassStyle,
              padding: '8px 20px',
              cursor: step() === 0 ? 'not-allowed' : 'pointer',
              'font-size': '13px',
              color: step() === 0 ? colors.textMuted : colors.text,
              opacity: step() === 0 ? '0.5' : '1',
              border: `1px solid ${colors.border}`,
            }}
          >
            Назад
          </button>
          <span style={{ 'font-size': '12px', color: colors.textMuted, 'font-family': 'monospace' }}>
            Шаг {step() + 1} / {STEPS.length}
          </span>
          <button
            onClick={() => setStep(Math.min(STEPS.length - 1, step() + 1))}
            disabled={step() === STEPS.length - 1}
            style={{
              ...glassStyle,
              padding: '8px 20px',
              cursor: step() === STEPS.length - 1 ? 'not-allowed' : 'pointer',
              'font-size': '13px',
              color: step() === STEPS.length - 1 ? colors.textMuted : colors.text,
              opacity: step() === STEPS.length - 1 ? '0.5' : '1',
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
