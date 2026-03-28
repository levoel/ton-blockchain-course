/**
 * BasicUpgradeDiagram - Basic contract upgrade flow
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function BasicUpgradeDiagram() {
  return (
    <DiagramContainer title="Базовое обновление контракта" color="amber">
      <FlowRow gap={16}>
        <FlowNode variant="app" size="md">Администратор</FlowNode>
        <Arrow direction="right" />
        <FlowColumn gap={4}>
          <FlowNode variant="service" size="lg">
            <div style={{ fontWeight: 600, marginBottom: 6 }}>Контракт</div>
            <div style={{ fontSize: 11, opacity: 0.8, textAlign: 'left' }}>├── Проверить: sender == admin?</div>
            <div style={{ fontSize: 11, opacity: 0.8, textAlign: 'left' }}>├── set_code(новый_код)</div>
            <div style={{ fontSize: 11, opacity: 0.8, textAlign: 'left' }}>├── set_data(новые_данные)</div>
            <div style={{ fontSize: 11, opacity: 0.8, textAlign: 'left' }}>└── OK: код обновлён</div>
          </FlowNode>
        </FlowColumn>
      </FlowRow>
    </DiagramContainer>
  );
}
