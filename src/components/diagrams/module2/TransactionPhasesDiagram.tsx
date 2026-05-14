/** @jsxImportSource solid-js */
/**
 * TransactionPhasesDiagram - 5 phases of TON transaction execution
 *
 * Shows: Storage → Credit → Compute → Action → Bounce
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

const phases = [
  { label: '1. Storage Phase', desc: 'списание storage fees', variant: 'storage' as const },
  { label: '2. Credit Phase', desc: 'зачисление value сообщения', variant: 'compute' as const },
  { label: '3. Compute Phase', desc: 'выполнение TVM, формирование out_actions', variant: 'service' as const },
  { label: '4. Action Phase', desc: 'отправка сообщений, обновление состояния', variant: 'connector' as const },
  { label: '5. Bounce Phase', desc: '(при ошибке) возврат value отправителю', variant: 'app' as const },
];

export function TransactionPhasesDiagram() {
  return (
    <DiagramContainer title="Фазы выполнения транзакции" color="amber">
      <FlowColumn gap={8}>
        <FlowNode variant="cluster" size="lg" style={{ width: '100%', 'text-align': 'left' }}>
          <div style={{ 'font-weight': '600', 'margin-bottom': '8px' }}>Транзакция</div>
        </FlowNode>
        {phases.map((phase) => (
          <FlowRow gap={12} justify="start">
            <FlowNode variant={phase.variant} size="sm" style={{ 'min-width': '160px', 'text-align': 'left' }}>
              {phase.label}
            </FlowNode>
            <span style={{ 'font-size': '12px', color: 'rgba(255,255,255,0.5)' }}>→</span>
            <span style={{ 'font-size': '12px', color: 'rgba(255,255,255,0.6)' }}>{phase.desc}</span>
          </FlowRow>
        ))}
      </FlowColumn>
    </DiagramContainer>
  );
}
