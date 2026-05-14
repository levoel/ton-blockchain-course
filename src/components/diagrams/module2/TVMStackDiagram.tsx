/** @jsxImportSource solid-js */
/**
 * TVMStackDiagram - Interactive TVM stack execution step-through
 *
 * Shows a realistic mini-program "Отправка TON с контракта" with ~10 steps,
 * rendering the stack bottom-to-top with highlighted current element.
 */

import { createSignal } from 'solid-js';
import { DiagramContainer } from '@primitives/DiagramContainer';
import { DiagramTooltip } from '@primitives/Tooltip';
import { DataBox } from '@primitives/DataBox';
import { colors, glassStyle } from '@primitives/shared';

interface TVMStep {
  instruction: string;
  description: string;
  stack: string[];
  highlightIndex: number;
  tooltip: string;
}

const STEPS: TVMStep[] = [
  {
    instruction: 'PUSHINT 1000000000',
    description: 'Помещаем на стек сумму для отправки: 1 TON = 10^9 нано-TON',
    stack: ['1000000000'],
    highlightIndex: 0,
    tooltip: 'PUSHINT — помещает целое число на вершину стека. TVM работает с 257-битными знаковыми целыми числами.',
  },
  {
    instruction: 'PUSHINT 0',
    description: 'Помещаем флаги сообщения: 0 = обычное внутреннее сообщение',
    stack: ['1000000000', '0'],
    highlightIndex: 1,
    tooltip: 'Флаги сообщения определяют тип: 0 = обычное, 1 = с bounce, 128 = перенести весь баланс.',
  },
  {
    instruction: 'NEWC',
    description: 'Создаём новый Cell Builder для формирования тела сообщения',
    stack: ['1000000000', '0', 'Builder{}'],
    highlightIndex: 2,
    tooltip: 'NEWC — создаёт пустой Cell Builder. В TON все данные хранятся в ячейках (cells) — структура дерева.',
  },
  {
    instruction: 'STSLICE addr',
    description: 'Записываем адрес получателя (Slice) в Builder',
    stack: ['1000000000', '0', 'Builder{addr}'],
    highlightIndex: 2,
    tooltip: 'STSLICE — сохраняет Slice (фрагмент данных ячейки) в Builder. Адреса TON — это MsgAddressInt (267 бит).',
  },
  {
    instruction: 'STGRAMS',
    description: 'Записываем сумму TON (VarUInteger 16) в Builder. Берём сумму из глубины стека.',
    stack: ['0', 'Builder{addr,1TON}'],
    highlightIndex: 1,
    tooltip: 'STGRAMS — сохраняет количество нано-TON в Builder в формате VarUInteger 16 (до 2^120 нано-TON).',
  },
  {
    instruction: 'ENDC',
    description: 'Завершаем Builder и получаем готовую Cell — тело сообщения',
    stack: ['0', 'Cell{msg}'],
    highlightIndex: 1,
    tooltip: 'ENDC — завершает Builder и создаёт неизменяемую Cell. После ENDC данные нельзя изменить.',
  },
  {
    instruction: 'PUSHINT 64',
    description: 'Помещаем mode для SENDRAWMSG: 64 = перенести остаток входящего сообщения',
    stack: ['0', 'Cell{msg}', '64'],
    highlightIndex: 2,
    tooltip: 'Mode 64 = CARRY_REMAINING_GAS. Остаток TON из входящего сообщения прикрепляется к исходящему.',
  },
  {
    instruction: 'SENDRAWMSG',
    description: 'Отправляем сообщение! Забираем Cell и mode со стека, помещаем в очередь исходящих сообщений',
    stack: ['0'],
    highlightIndex: 0,
    tooltip: 'SENDRAWMSG — ставит сообщение в очередь отправки. Фактическая отправка произойдёт после завершения выполнения контракта.',
  },
  {
    instruction: 'DROP',
    description: 'Удаляем оставшийся элемент (флаги) со стека. Стек пуст — выполнение завершено.',
    stack: [],
    highlightIndex: -1,
    tooltip: 'DROP — удаляет элемент с вершины стека. Чистый стек по завершении — корректное поведение контракта.',
  },
];

export function TVMStackDiagram() {
  const [step, setStep] = createSignal(0);

  const current = () => STEPS[step()];

  return (
    <DiagramContainer title="TVM Stack Machine" color="purple">
      <div style={{ display: 'flex', 'flex-direction': 'column', gap: '14px' }}>
        {/* Program title */}
        <div style={{
          'font-size': '11px',
          color: colors.textMuted,
          'text-align': 'center',
          'text-transform': 'uppercase',
          'letter-spacing': '0.05em',
        }}>
          Программа: Отправка TON с контракта
        </div>

        {/* Main layout: instruction + stack side by side */}
        <div style={{ display: 'flex', gap: '14px', 'flex-wrap': 'wrap' }}>
          {/* Instruction panel */}
          <div style={{ flex: '1 1 200px', display: 'flex', 'flex-direction': 'column', gap: '10px' }}>
            <DiagramTooltip content={current().tooltip}>
              <DataBox
                label="Инструкция"
                value={current().instruction}
                variant="highlight"
              />
            </DiagramTooltip>
            <div style={{
              ...glassStyle,
              padding: '12px',
              'font-size': '12px',
              color: colors.text,
              'line-height': '1.6',
            }}>
              {current().description}
            </div>

            {/* All instructions list */}
            <div style={{ ...glassStyle, padding: '10px' }}>
              <div style={{
                'font-size': '10px',
                color: colors.textMuted,
                'margin-bottom': '6px',
                'text-transform': 'uppercase',
                'letter-spacing': '0.05em',
              }}>
                Все инструкции
              </div>
              <div style={{ display: 'flex', 'flex-direction': 'column', gap: '2px' }}>
                {STEPS.map((s, i) => (
                  <div
                    onClick={() => setStep(i)}
                    style={{
                      'font-size': '11px',
                      'font-family': 'monospace',
                      padding: '3px 6px',
                      'border-radius': '4px',
                      cursor: 'pointer',
                      color: i === step() ? colors.secondary : i < step() ? colors.textMuted : colors.text,
                      background: i === step() ? `${colors.secondary}15` : 'transparent',
                      border: `1px solid ${i === step() ? colors.secondary + '40' : 'transparent'}`,
                      'text-decoration': i < step() ? 'line-through' : 'none',
                      opacity: i < step() ? '0.5' : '1',
                      transition: 'all 150ms ease',
                    }}
                  >
                    {s.instruction}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stack visualization - bottom to top */}
          <div style={{ flex: '1 1 160px', display: 'flex', 'flex-direction': 'column', 'justify-content': 'flex-end' }}>
            <div style={{
              'font-size': '10px',
              color: colors.textMuted,
              'text-align': 'center',
              'margin-bottom': '6px',
              'text-transform': 'uppercase',
              'letter-spacing': '0.05em',
            }}>
              Стек ({current().stack.length} {current().stack.length === 1 ? 'элемент' : current().stack.length < 5 ? 'элемента' : 'элементов'})
            </div>

            <div style={{
              ...glassStyle,
              padding: '10px',
              'min-height': '180px',
              display: 'flex',
              'flex-direction': 'column-reverse',
              gap: '4px',
              'justify-content': 'flex-start',
            }}>
              {current().stack.length === 0 ? (
                <div style={{
                  'text-align': 'center',
                  'font-size': '12px',
                  color: colors.textMuted,
                  padding: '20px',
                  'font-style': 'italic',
                }}>
                  Стек пуст
                </div>
              ) : (
                current().stack.map((val, i) => (
                  <div
                    style={{
                      ...glassStyle,
                      padding: '8px 12px',
                      'font-family': 'monospace',
                      'font-size': '12px',
                      color: i === current().highlightIndex ? colors.secondary : colors.text,
                      border: `1px solid ${i === current().highlightIndex ? colors.secondary + '80' : colors.border}`,
                      background: i === current().highlightIndex ? `${colors.secondary}15` : 'rgba(255, 255, 255, 0.03)',
                      'text-align': 'center',
                      transition: 'all 200ms ease',
                    }}
                  >
                    <div style={{ 'font-size': '9px', color: colors.textMuted, 'margin-bottom': '2px' }}>
                      s{current().stack.length - 1 - i}
                    </div>
                    {val}
                  </div>
                ))
              )}
            </div>

            {/* Stack direction indicator */}
            <div style={{
              display: 'flex',
              'justify-content': 'space-between',
              'font-size': '9px',
              color: colors.textMuted,
              'margin-top': '4px',
              padding: '0 4px',
            }}>
              <span>bottom</span>
              <span>top (s0)</span>
            </div>
          </div>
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
