/** @jsxImportSource solid-js */
/**
 * JettonFlowDiagram - Interactive Jetton 2.0 architecture visualization
 *
 * Shows TON's sharded token architecture with 3 views:
 * 1. Architecture: Jetton Master + per-wallet contracts relationship
 * 2. Transfer: 4-step transfer flow between wallets
 * 3. Mint: 3-step minting flow from master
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

type ViewMode = 'architecture' | 'transfer' | 'mint';

interface Step {
  id: number;
  label: string;
  description: string;
  from: number;
  to: number;
  messageType: string;
}

const CONTRACTS = [
  {
    name: 'Jetton Master',
    role: 'Мастер-контракт. Хранит metadata, total_supply. Минтит новые Jetton Wallet при первом переводе.',
  },
  {
    name: 'Jetton Wallet A',
    role: 'Контракт баланса User A. Развёрнут в шардчейне User A. Хранит баланс токенов.',
  },
  {
    name: 'Jetton Wallet B',
    role: 'Контракт баланса User B. Развёрнут в шардчейне User B. Создаётся при первом переводе.',
  },
];

const TRANSFER_STEPS: Step[] = [
  {
    id: 1,
    label: 'transfer (0xf8a7ea5)',
    description:
      'User A отправляет transfer в свой Jetton Wallet A с указанием получателя (destination), суммы (amount) и forward_ton_amount.',
    from: -1,
    to: 1,
    messageType: 'internal',
  },
  {
    id: 2,
    label: 'internal_transfer',
    description:
      'Jetton Wallet A уменьшает баланс и отправляет internal_transfer в Jetton Wallet B с amount, from и response_destination.',
    from: 1,
    to: 2,
    messageType: 'internal',
  },
  {
    id: 3,
    label: 'transfer_notification (0x7362d09c)',
    description:
      'Jetton Wallet B увеличивает баланс и отправляет transfer_notification получателю User B с amount и sender.',
    from: 2,
    to: -2,
    messageType: 'internal',
  },
  {
    id: 4,
    label: 'excesses (0xd53276db)',
    description:
      'Jetton Wallet B возвращает неиспользованный TON отправителю User A через excesses сообщение.',
    from: 2,
    to: -1,
    messageType: 'internal',
  },
];

const MINT_STEPS: Step[] = [
  {
    id: 1,
    label: 'mint',
    description:
      'Owner отправляет mint запрос в Jetton Master с указанием amount и receiver.',
    from: -1,
    to: 0,
    messageType: 'internal',
  },
  {
    id: 2,
    label: 'internal_transfer',
    description:
      'Jetton Master увеличивает total_supply и отправляет internal_transfer в Jetton Wallet получателя (создаёт wallet если не существует).',
    from: 0,
    to: 1,
    messageType: 'internal',
  },
  {
    id: 3,
    label: 'excesses',
    description:
      'Jetton Wallet возвращает неиспользованный TON обратно Owner через excesses сообщение.',
    from: 1,
    to: -1,
    messageType: 'internal',
  },
];

const VIEW_LABELS: Record<ViewMode, string> = {
  architecture: 'Архитектура',
  transfer: 'Перевод',
  mint: 'Минтинг',
};

export function JettonFlowDiagram() {
  const [view, setView] = createSignal<ViewMode>('architecture');
  const [step, setStep] = createSignal(0);

  const steps = () => (view() === 'transfer' ? TRANSFER_STEPS : MINT_STEPS);
  const current = () => steps()[step()];

  const handleViewChange = (newView: ViewMode) => {
    setView(newView);
    setStep(0);
  };

  const contractStyle = (index: number): JSX.CSSProperties => {
    if (view() === 'architecture') {
      return {
        ...glassStyle,
        padding: '16px 20px',
        'text-align': 'center',
        'min-width': '120px',
        flex: '1 1 0',
        border: `1px solid ${colors.border}`,
        background: 'rgba(255, 255, 255, 0.03)',
        transition: 'all 300ms ease',
      };
    }

    const isFrom = current()?.from === index;
    const isTo = current()?.to === index;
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

  const getFromLabel = (from: number): string => {
    if (from === -1) return view() === 'mint' ? 'Owner' : 'User A';
    if (from === -2) return 'User B';
    return CONTRACTS[from]?.name ?? '';
  };

  const getToLabel = (to: number): string => {
    if (to === -1) return 'User A';
    if (to === -2) return 'User B';
    return CONTRACTS[to]?.name ?? '';
  };

  return (
    <DiagramContainer title="Jetton 2.0: шардированная архитектура токенов" color="blue">
      <div style={{ display: 'flex', 'flex-direction': 'column', gap: '16px' }}>
        {/* View selector tabs */}
        <div style={{ display: 'flex', gap: '8px', 'justify-content': 'center' }}>
          {(Object.keys(VIEW_LABELS) as ViewMode[]).map((v) => (
            <button
              onClick={() => handleViewChange(v)}
              style={{
                ...glassStyle,
                padding: '8px 20px',
                cursor: 'pointer',
                'font-size': '13px',
                'font-weight': v === view() ? '600' : '400',
                color: v === view() ? colors.text : colors.textMuted,
                border: `1px solid ${v === view() ? colors.accent + '80' : colors.border}`,
                background: v === view() ? `${colors.accent}15` : 'rgba(255, 255, 255, 0.02)',
                transition: 'all 300ms ease',
              }}
            >
              {VIEW_LABELS[v]}
            </button>
          ))}
        </div>

        {/* Contract nodes */}
        <div style={{ display: 'flex', gap: '12px', 'flex-wrap': 'wrap', 'justify-content': 'center' }}>
          {CONTRACTS.map((contract, i) => (
            <DiagramTooltip content={contract.role}>
              <div style={contractStyle(i)}>
                <div style={{ 'font-size': '13px', 'font-weight': '600', color: colors.text }}>
                  {contract.name}
                </div>
                <div style={{ 'font-size': '10px', color: colors.textMuted, 'margin-top': '4px' }}>
                  {i === 0 ? 'Мастер' : `Шардчейн ${i === 1 ? 'A' : 'B'}`}
                </div>
              </div>
            </DiagramTooltip>
          ))}
        </div>

        {/* Architecture view: static data boxes */}
        {view() === 'architecture' && (
          <>
            <div style={{ display: 'flex', gap: '12px', 'flex-wrap': 'wrap', 'justify-content': 'center' }}>
              <div style={{ display: 'flex', 'flex-direction': 'column', gap: '8px', 'align-items': 'center', flex: '1 1 0' }}>
                <DataBox label="Total Supply" value="1,000,000" />
              </div>
              <div style={{ display: 'flex', 'flex-direction': 'column', gap: '8px', 'align-items': 'center', flex: '1 1 0' }}>
                <DataBox label="Balance A" value="600,000" />
              </div>
              <div style={{ display: 'flex', 'flex-direction': 'column', gap: '8px', 'align-items': 'center', flex: '1 1 0' }}>
                <DataBox label="Balance B" value="400,000" />
              </div>
            </div>

            {/* Architecture arrows showing relationships */}
            <div style={{ display: 'flex', 'flex-direction': 'column', gap: '8px' }}>
              <div style={{
                ...glassStyle,
                padding: '10px 14px',
                display: 'flex',
                'align-items': 'center',
                gap: '10px',
                border: `1px solid ${colors.border}`,
              }}>
                <div style={{ 'font-size': '11px', color: colors.textMuted, 'min-width': '100px' }}>
                  Jetton Master
                </div>
                <Arrow direction="right" />
                <div style={{ 'font-size': '11px', color: colors.textMuted, 'min-width': '100px' }}>
                  Jetton Wallet A
                </div>
                <div style={{ 'font-size': '11px', 'font-family': 'monospace', color: colors.textMuted, flex: '1' }}>
                  deploys / manages
                </div>
              </div>
              <div style={{
                ...glassStyle,
                padding: '10px 14px',
                display: 'flex',
                'align-items': 'center',
                gap: '10px',
                border: `1px solid ${colors.border}`,
              }}>
                <div style={{ 'font-size': '11px', color: colors.textMuted, 'min-width': '100px' }}>
                  Jetton Master
                </div>
                <Arrow direction="right" />
                <div style={{ 'font-size': '11px', color: colors.textMuted, 'min-width': '100px' }}>
                  Jetton Wallet B
                </div>
                <div style={{ 'font-size': '11px', 'font-family': 'monospace', color: colors.textMuted, flex: '1' }}>
                  deploys / manages
                </div>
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
              Каждый пользователь имеет свой отдельный Jetton Wallet контракт,
              развёрнутый в его шардчейне. В отличие от ERC-20, балансы не хранятся
              в одном контракте.
            </div>
          </>
        )}

        {/* Transfer / Mint step views */}
        {view() !== 'architecture' && current() && (
          <>
            {/* Message flow arrows */}
            <div style={{ display: 'flex', 'flex-direction': 'column', gap: '8px' }}>
              {steps().map((s, i) => (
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
                    {getFromLabel(s.from)}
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
                    {getToLabel(s.to)}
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
                {view() === 'transfer' ? 'Перевод' : 'Минтинг'} — Шаг {step() + 1} / {steps().length}
              </div>
              <div style={{ 'font-size': '13px', color: colors.text, 'line-height': '1.6', 'margin-bottom': '12px' }}>
                {current().description}
              </div>

              <div style={{ display: 'flex', gap: '8px', 'flex-wrap': 'wrap' }}>
                <DataBox
                  label="Тип сообщения"
                  value={current().messageType}
                />
                <DataBox
                  label="Отправитель"
                  value={getFromLabel(current().from)}
                />
                <DataBox
                  label="Получатель"
                  value={getToLabel(current().to)}
                />
              </div>
            </div>

            {/* Key insight for transfer/mint */}
            <div style={{
              'font-size': '11px',
              color: colors.accent,
              'text-align': 'center',
              'line-height': '1.5',
              padding: '8px 12px',
              ...glassStyle,
              border: `1px solid ${colors.accent}20`,
            }}>
              {view() === 'transfer'
                ? 'Перевод Jetton — это 4 отдельных транзакции между разными контрактами в разных шардчейнах.'
                : 'Минтинг создаёт новые токены через Jetton Master и пересылает их в Jetton Wallet получателя.'}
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
                Шаг {step() + 1} / {steps().length}
              </span>
              <button
                onClick={() => setStep(Math.min(steps().length - 1, step() + 1))}
                disabled={step() === steps().length - 1}
                style={{
                  ...glassStyle,
                  padding: '8px 20px',
                  cursor: step() === steps().length - 1 ? 'not-allowed' : 'pointer',
                  'font-size': '13px',
                  color: step() === steps().length - 1 ? colors.textMuted : colors.text,
                  opacity: step() === steps().length - 1 ? '0.5' : '1',
                  border: `1px solid ${colors.border}`,
                }}
              >
                Далее
              </button>
            </div>
          </>
        )}
      </div>
    </DiagramContainer>
  );
}
