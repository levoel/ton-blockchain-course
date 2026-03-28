/**
 * TransactionPhasesDiagram - 5 phases of TON transaction execution
 *
 * Shows: Storage → Credit → Compute → Action → Bounce
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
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
        <FlowNode variant="cluster" size="lg" style={{ width: '100%', textAlign: 'left' }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Транзакция</div>
        </FlowNode>
        {phases.map((phase, i) => (
          <FlowRow key={phase.label} gap={12} justify="start">
            <FlowNode variant={phase.variant} size="sm" style={{ minWidth: 160, textAlign: 'left' }}>
              {phase.label}
            </FlowNode>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>→</span>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{phase.desc}</span>
          </FlowRow>
        ))}
      </FlowColumn>
    </DiagramContainer>
  );
}
