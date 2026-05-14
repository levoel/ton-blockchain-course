/** @jsxImportSource solid-js */
/**
 * BotUserFlowDiagram - Full user journey through bot + mini app
 */

import { DiagramContainer } from '@primitives/DiagramContainer';

const steps = [
  { text: '/start → Бот приветствует, показывает Menu Button', indent: 1 },
  { text: 'Menu Button → Mini App открывается', indent: 1 },
  { text: 'initData → Backend валидирует пользователя', indent: 2 },
  { text: 'TON Connect → Кошелёк подключён', indent: 2 },
  { text: 'ton_proof → Backend связывает user_id + address', indent: 2 },
  { text: 'Stars Payment → Покупка цифрового товара', indent: 2 },
  { text: 'TON Transaction → On-chain операция', indent: 2 },
  { text: 'sendData → Финальные данные боту', indent: 2, last2: true },
  { text: 'Бот отправляет уведомления и подтверждения', indent: 1, last: true },
];

export function BotUserFlowDiagram() {
  return (
    <DiagramContainer title="Полный путь пользователя" color="emerald">
      <div style={{
        'font-family': 'monospace',
        'font-size': '12px',
        'line-height': '1.8',
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        'border-radius': '8px',
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ color: 'rgba(52, 211, 153, 0.9)', 'font-weight': '600', 'margin-bottom': '4px' }}>Telegram User</div>
        {steps.map((step) => (
          <div style={{
            'padding-left': `${step.indent * 16}px`,
            color: 'rgba(255,255,255,0.7)',
          }}>
            {step.last ? '└── ' : step.last2 ? '└── ' : '├── '}{step.text}
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}
