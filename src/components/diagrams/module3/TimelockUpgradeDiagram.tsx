/** @jsxImportSource solid-js */
/**
 * TimelockUpgradeDiagram - Two-phase timelocked upgrade
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function TimelockUpgradeDiagram() {
  return (
    <DiagramContainer title="Отложенное обновление (Timelocked)" color="purple">
      <FlowColumn gap={16}>
        <FlowRow gap={16}>
          <FlowNode variant="app" size="sm">Администратор</FlowNode>
          <Arrow direction="right" label="Этап 1" />
          <FlowNode variant="service" size="md">
            <div style={{ 'font-weight': '600', 'margin-bottom': '4px' }}>Запрос обновления</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>Сохранить pending_code</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>pending_until = now() + DELAY</div>
          </FlowNode>
        </FlowRow>

        <div style={{
          'text-align': 'center',
          'font-size': '12px',
          color: 'rgba(255,255,255,0.5)',
          padding: '8px 16px',
          background: 'rgba(255,255,255,0.03)',
          'border-radius': '8px',
          border: '1px dashed rgba(255,255,255,0.15)',
        }}>
          ⏳ DELAY (например, 24 часа) ⏳
        </div>

        <FlowRow gap={16}>
          <FlowNode variant="app" size="sm">Администратор</FlowNode>
          <Arrow direction="right" label="Этап 2" />
          <FlowNode variant="connector" size="md">
            <div style={{ 'font-weight': '600', 'margin-bottom': '4px' }}>Подтверждение</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>Проверить: now() ≥ pending_until?</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>set_code(pending_code)</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>OK: код обновлён</div>
          </FlowNode>
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}
