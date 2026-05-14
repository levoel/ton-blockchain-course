/** @jsxImportSource solid-js */
/**
 * UpgradePhasesDiagram - set_code vs set_data execution phases
 *
 * Shows Compute Phase (immediate set_data) vs Action Phase (deferred set_code).
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function UpgradePhasesDiagram() {
  return (
    <DiagramContainer title="Транзакция обновления: Compute Phase vs Action Phase" color="rose">
      <FlowColumn gap={12}>
        <FlowRow gap={16}>
          <FlowNode variant="compute" size="lg">
            <div style={{ 'font-weight': '600', 'margin-bottom': '6px' }}>Compute Phase</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>1. Проверить отправителя</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>2. set_data(новые_данные) ← немедленно</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>3. set_code(новый_код) →</div>
          </FlowNode>

          <Arrow direction="right" label="отложено" />

          <FlowNode variant="connector" size="lg">
            <div style={{ 'font-weight': '600', 'margin-bottom': '6px' }}>Action Phase</div>
            <div style={{ 'font-size': '11px', opacity: '0.8' }}>4. Применить новый код</div>
          </FlowNode>
        </FlowRow>

        <div style={{
          'font-size': '11px',
          color: 'rgba(255,255,255,0.5)',
          'text-align': 'center',
          padding: '8px 12px',
          background: 'rgba(255,255,255,0.03)',
          'border-radius': '8px',
          border: '1px solid rgba(255,255,255,0.06)',
        }}>
          После транзакции: контракт имеет новый код И новые данные
        </div>
      </FlowColumn>
    </DiagramContainer>
  );
}
