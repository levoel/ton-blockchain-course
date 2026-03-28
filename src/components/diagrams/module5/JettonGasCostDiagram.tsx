/**
 * JettonGasCostDiagram - Gas cost breakdown for Jetton transfer
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowColumn } from '@primitives/FlowColumn';

const costs = [
  { label: 'Газ транзакции 1 (transfer)', value: '~0.01 TON' },
  { label: 'Газ транзакции 2 (internal_transfer)', value: '~0.01 TON' },
  { label: 'Газ транзакции 3 (transfer_notification)', value: '~0.01 TON' },
  { label: 'Газ транзакции 4 (excesses)', value: '~0.005 TON' },
  { label: 'forward_ton_amount (для User B)', value: 'по запросу' },
  { label: 'Деплой Jetton Wallet B (если новый)', value: '~0.05 TON' },
];

export function JettonGasCostDiagram() {
  return (
    <DiagramContainer title="Прикреплённые TON User A должны покрыть" color="amber">
      <div style={{
        fontFamily: 'monospace',
        fontSize: 12,
        lineHeight: 1.8,
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        {costs.map((cost, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>
              {i < costs.length - 1 ? '├── ' : '└── '}{cost.label}
            </span>
            <span style={{ color: 'rgba(245, 158, 11, 0.8)', whiteSpace: 'nowrap' }}>
              {cost.value}
            </span>
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}
