/**
 * TVMStackDiagram - Interactive TVM stack execution step-through
 *
 * Shows a realistic mini-program "Отправка TON с контракта" with ~10 steps,
 * rendering the stack bottom-to-top with highlighted current element.
 */

import { useState } from 'react';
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
  const [step, setStep] = useState(0);

  const current = STEPS[step];

  return (
    <DiagramContainer title="TVM Stack Machine" color="purple">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Program title */}
        <div style={{
          fontSize: 11,
          color: colors.textMuted,
          textAlign: 'center',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}>
          Программа: Отправка TON с контракта
        </div>

        {/* Main layout: instruction + stack side by side */}
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {/* Instruction panel */}
          <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <DiagramTooltip content={current.tooltip}>
              <DataBox
                label="Инструкция"
                value={current.instruction}
                variant="highlight"
              />
            </DiagramTooltip>
            <div style={{
              ...glassStyle,
              padding: 12,
              fontSize: 12,
              color: colors.text,
              lineHeight: 1.6,
            }}>
              {current.description}
            </div>

            {/* All instructions list */}
            <div style={{ ...glassStyle, padding: 10 }}>
              <div style={{
                fontSize: 10,
                color: colors.textMuted,
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                Все инструкции
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {STEPS.map((s, i) => (
                  <div
                    key={i}
                    onClick={() => setStep(i)}
                    style={{
                      fontSize: 11,
                      fontFamily: 'monospace',
                      padding: '3px 6px',
                      borderRadius: 4,
                      cursor: 'pointer',
                      color: i === step ? colors.secondary : i < step ? colors.textMuted : colors.text,
                      background: i === step ? `${colors.secondary}15` : 'transparent',
                      border: `1px solid ${i === step ? colors.secondary + '40' : 'transparent'}`,
                      textDecoration: i < step ? 'line-through' : 'none',
                      opacity: i < step ? 0.5 : 1,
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
          <div style={{ flex: '1 1 160px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
            <div style={{
              fontSize: 10,
              color: colors.textMuted,
              textAlign: 'center',
              marginBottom: 6,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              Стек ({current.stack.length} {current.stack.length === 1 ? 'элемент' : current.stack.length < 5 ? 'элемента' : 'элементов'})
            </div>

            <div style={{
              ...glassStyle,
              padding: 10,
              minHeight: 180,
              display: 'flex',
              flexDirection: 'column-reverse',
              gap: 4,
              justifyContent: 'flex-start',
            }}>
              {current.stack.length === 0 ? (
                <div style={{
                  textAlign: 'center',
                  fontSize: 12,
                  color: colors.textMuted,
                  padding: 20,
                  fontStyle: 'italic',
                }}>
                  Стек пуст
                </div>
              ) : (
                current.stack.map((val, i) => (
                  <div
                    key={`${step}-${i}`}
                    style={{
                      ...glassStyle,
                      padding: '8px 12px',
                      fontFamily: 'monospace',
                      fontSize: 12,
                      color: i === current.highlightIndex ? colors.secondary : colors.text,
                      border: `1px solid ${i === current.highlightIndex ? colors.secondary + '80' : colors.border}`,
                      background: i === current.highlightIndex ? `${colors.secondary}15` : 'rgba(255, 255, 255, 0.03)',
                      textAlign: 'center',
                      transition: 'all 200ms ease',
                    }}
                  >
                    <div style={{ fontSize: 9, color: colors.textMuted, marginBottom: 2 }}>
                      s{current.stack.length - 1 - i}
                    </div>
                    {val}
                  </div>
                ))
              )}
            </div>

            {/* Stack direction indicator */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 9,
              color: colors.textMuted,
              marginTop: 4,
              padding: '0 4px',
            }}>
              <span>bottom</span>
              <span>top (s0)</span>
            </div>
          </div>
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
