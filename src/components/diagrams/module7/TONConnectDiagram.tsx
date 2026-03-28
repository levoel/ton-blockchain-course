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

import { useState } from 'react';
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
      border: `1px solid ${isActive ? colors.accent + '80' : colors.border}`,
      background: isActive ? `${colors.accent}15` : 'rgba(255, 255, 255, 0.03)',
      transition: 'all 300ms ease',
    };
  };

  const getArrowOpacity = (arrowIndex: number): number => {
    if (arrowIndex === step) return 1;
    if (arrowIndex < step) return 0.3;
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
                  {actor.subtitle}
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
                border: `1px solid ${i === step ? colors.accent + '60' : colors.border}`,
                background: i === step ? `${colors.accent}10` : 'rgba(255, 255, 255, 0.02)',
                transition: 'all 300ms ease',
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: i === step ? colors.accent : colors.textMuted,
                  minWidth: 20,
                }}
              >
                {s.id}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: colors.textMuted,
                  minWidth: 80,
                }}
              >
                {getFromLabel(s.from)}
              </div>
              <Arrow
                direction="right"
                style={{ opacity: i === step ? 1 : 0.4 }}
                color={i === step ? colors.accent : undefined}
              />
              <div
                style={{
                  fontSize: 11,
                  color: colors.textMuted,
                  minWidth: 80,
                }}
              >
                {getToLabel(s.to)}
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontFamily: 'monospace',
                  color: i === step ? colors.text : colors.textMuted,
                  flex: 1,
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
            padding: 14,
            border: `1px solid ${colors.accent}30`,
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: colors.accent,
              marginBottom: 8,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontWeight: 600,
            }}
          >
            Handshake -- Шаг {step + 1} / {STEPS.length}
          </div>
          <div style={{ fontSize: 13, color: colors.text, lineHeight: 1.6, marginBottom: 12 }}>
            {current.description}
          </div>

          {/* Message properties */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <DataBox
              label="Тип"
              value={current.messageType}
              variant={current.messageType === 'encrypted' ? 'highlight' : 'default'}
            />
            <DataBox label="Шифрование" value={current.encryption} />
          </div>
        </div>

        {/* Key insight */}
        <div
          style={{
            fontSize: 11,
            color: colors.accent,
            textAlign: 'center',
            lineHeight: 1.5,
            padding: '8px 12px',
            ...glassStyle,
            border: `1px solid ${colors.accent}20`,
          }}
        >
          Bridge не видит содержимое сообщений -- все данные зашифрованы end-to-end через X25519
          (Diffie-Hellman). dApp и кошелёк могут быть на разных устройствах.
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
