/** @jsxImportSource solid-js */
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
            <div style={{ 'font-weight': '600', 'margin-bottom': '6px' }}>Контракт</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'text-align': 'left' }}>├── Проверить: sender == admin?</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'text-align': 'left' }}>├── set_code(новый_код)</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'text-align': 'left' }}>├── set_data(новые_данные)</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'text-align': 'left' }}>└── OK: код обновлён</div>
          </FlowNode>
        </FlowColumn>
      </FlowRow>
    </DiagramContainer>
  );
}
