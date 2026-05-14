/** @jsxImportSource solid-js */
/**
 * TONConnectDiagram - Bridge protocol handshake visualization
 *
 * Shows 5-step TON Connect 2.0 bridge handshake between 3 actors:
 * dApp, Bridge (HTTP server), and Wallet (Tonkeeper/MyTonWallet).
 * Each step shows how the encrypted session is established via SSE.
 *
 * All text in Russian with English technical terms preserved.
 * Follows MessageRoutingDiagram.tsx pattern exactly.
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
  encryption: string;
}

const ACTORS = [
  {
    name: 'dApp',
    subtitle: 'Приложение',
    role: 'Приложение. Генерирует KeyPair A (X25519), показывает QR-код с Client ID и ConnectRequest, подписывается на SSE-поток bridge.',
  },
  {
    name: 'Bridge',
    subtitle: 'HTTP-сервер',
    role: 'HTTP-сервер, ретранслирующий зашифрованные сообщения через SSE. Не видит содержимое. У каждого кошелька свой bridge endpoint (например bridge.tonapi.io).',
  },
  {
    name: 'Кошелёк',
    subtitle: 'Tonkeeper / MyTonWallet',
    role: 'Tonkeeper, MyTonWallet и др. Генерирует KeyPair B (X25519), подтверждает подключение, подписывает транзакции.',
  },
];

const STEPS: Step[] = [
  {
    id: 1,
    label: 'QR / Universal Link',
    description:
      'dApp генерирует KeyPair A (X25519) и отображает QR-код или Universal Link с Client ID (публичный ключ A) и ConnectRequest.',
    from: 0,
    to: -1,
    messageType: 'visual',
    encryption: 'нет (открытый)',
  },
  {
    id: 2,
    label: 'SSE Subscribe (A)',
    description:
      'dApp подписывается на SSE-поток bridge по своему Client ID. Bridge начинает ожидать сообщения для этого ID.',
    from: 0,
    to: 1,
    messageType: 'SSE',
    encryption: 'нет (подписка)',
  },
  {
    id: 3,
    label: 'Scan + KeyPair B',
    description:
      'Кошелёк сканирует QR-код, извлекает Client ID и ConnectRequest. Генерирует собственный KeyPair B и подключается к bridge SSE.',
    from: 2,
    to: 1,
    messageType: 'SSE',
    encryption: 'нет (подписка)',
  },
  {
    id: 4,
    label: 'ConnectResponse',
    description:
      'Кошелёк шифрует ConnectResponse ключом A (X25519 shared secret) и отправляет через bridge. Bridge ретранслирует в SSE-поток dApp.',
    from: 2,
    to: 0,
    messageType: 'encrypted',
    encryption: 'X25519 + NaCl',
  },
  {
    id: 5,
    label: 'Сессия установлена',
    description:
      'Обе стороны имеют общий секрет через X25519 (Diffie-Hellman). Дальнейшие сообщения (SendTransactionRequest и др.) зашифрованы end-to-end.',
    from: 0,
    to: 2,
    messageType: 'session',
    encryption: 'end-to-end',
  },
];

export function TONConnectDiagram() {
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
      border: `1px solid ${isActive ? colors.accent + '80' : colors.border}`,
      background: isActive ? `${colors.accent}15` : 'rgba(255, 255, 255, 0.03)',
      transition: 'all 300ms ease',
    };
  };

  const getArrowOpacity = (arrowIndex: number): number => {
    if (arrowIndex === step()) return 1;
    if (arrowIndex < step()) return 0.3;
    return 0.1;
  };

  const getFromLabel = (from: number): string => {
    if (from === -1) return 'QR-код';
    return ACTORS[from]?.name ?? '';
  };

  const getToLabel = (to: number): string => {
    if (to === -1) return '(отображение)';
    return ACTORS[to]?.name ?? '';
  };

  return (
    <DiagramContainer title="TON Connect 2.0: bridge handshake" color="blue">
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
                  {actor.subtitle}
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
                border: `1px solid ${i === step() ? colors.accent + '60' : colors.border}`,
                background: i === step() ? `${colors.accent}10` : 'rgba(255, 255, 255, 0.02)',
                transition: 'all 300ms ease',
              }}
            >
              <div
                style={{
                  'font-size': '11px',
                  'font-weight': '700',
                  color: i === step() ? colors.accent : colors.textMuted,
                  'min-width': '20px',
                }}
              >
                {s.id}
              </div>
              <div
                style={{
                  'font-size': '11px',
                  color: colors.textMuted,
                  'min-width': '80px',
                }}
              >
                {getFromLabel(s.from)}
              </div>
              <Arrow
                direction="right"
                style={{ opacity: i === step() ? 1 : 0.4 }}
                color={i === step() ? colors.accent : undefined}
              />
              <div
                style={{
                  'font-size': '11px',
                  color: colors.textMuted,
                  'min-width': '80px',
                }}
              >
                {getToLabel(s.to)}
              </div>
              <div
                style={{
                  'font-size': '11px',
                  'font-family': 'monospace',
                  color: i === step() ? colors.text : colors.textMuted,
                  flex: '1',
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Current step details */}
        <div
          style={{
            ...glassStyle,
            padding: '14px',
            border: `1px solid ${colors.accent}30`,
          }}
        >
          <div
            style={{
              'font-size': '11px',
              color: colors.accent,
              'margin-bottom': '8px',
              'text-transform': 'uppercase',
              'letter-spacing': '0.05em',
              'font-weight': '600',
            }}
          >
            Handshake -- Шаг {step() + 1} / {STEPS.length}
          </div>
          <div style={{ 'font-size': '13px', color: colors.text, 'line-height': '1.6', 'margin-bottom': '12px' }}>
            {current().description}
          </div>

          {/* Message properties */}
          <div style={{ display: 'flex', gap: '8px', 'flex-wrap': 'wrap' }}>
            <DataBox
              label="Тип"
              value={current().messageType}
              variant={current().messageType === 'encrypted' ? 'highlight' : 'default'}
            />
            <DataBox label="Шифрование" value={current().encryption} />
          </div>
        </div>

        {/* Key insight */}
        <div
          style={{
            'font-size': '11px',
            color: colors.accent,
            'text-align': 'center',
            'line-height': '1.5',
            padding: '8px 12px',
            ...glassStyle,
            border: `1px solid ${colors.accent}20`,
          }}
        >
          Bridge не видит содержимое сообщений -- все данные зашифрованы end-to-end через X25519
          (Diffie-Hellman). dApp и кошелёк могут быть на разных устройствах.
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
