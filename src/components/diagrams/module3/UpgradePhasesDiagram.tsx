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
            <div style={{ fontWeight: 600, marginBottom: 6 }}>Compute Phase</div>
            <div style={{ fontSize: 11, opacity: 0.8 }}>1. Проверить отправителя</div>
            <div style={{ fontSize: 11, opacity: 0.8 }}>2. set_data(новые_данные) ← немедленно</div>
            <div style={{ fontSize: 11, opacity: 0.8 }}>3. set_code(новый_код) →</div>
          </FlowNode>

          <Arrow direction="right" label="отложено" />

          <FlowNode variant="connector" size="lg">
            <div style={{ fontWeight: 600, marginBottom: 6 }}>Action Phase</div>
            <div style={{ fontSize: 11, opacity: 0.8 }}>4. Применить новый код</div>
          </FlowNode>
        </FlowRow>

        <div style={{
          fontSize: 11,
          color: 'rgba(255,255,255,0.5)',
          textAlign: 'center',
          padding: '8px 12px',
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.06)',
        }}>
          После транзакции: контракт имеет новый код И новые данные
        </div>
      </FlowColumn>
    </DiagramContainer>
  );
}
