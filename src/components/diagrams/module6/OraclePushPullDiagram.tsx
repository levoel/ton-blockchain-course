/** @jsxImportSource solid-js */
/**
 * OraclePushPullDiagram - Push vs Pull oracle models
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function OraclePushPullDiagram() {
  return (
    <DiagramContainer title="Push-модель vs Pull-модель оракулов" color="blue">
      <FlowRow gap={32} align="start">
        <FlowColumn gap={10} style={{ flex: '1' }}>
          <div style={{ 'font-size': '12px', 'font-weight': '600', color: 'rgba(96, 165, 250, 0.9)', 'text-align': 'center' }}>
            Push-модель (Chainlink-стиль)
          </div>
          <FlowNode variant="monitoring" size="sm">Oracle Nodes</FlowNode>
          <Arrow direction="down" label="постоянно публикуют" />
          <FlowNode variant="service" size="sm">On-chain Contract</FlowNode>
        </FlowColumn>

        <FlowColumn gap={10} style={{ flex: '1' }}>
          <div style={{ 'font-size': '12px', 'font-weight': '600', color: 'rgba(52, 211, 153, 0.9)', 'text-align': 'center' }}>
            Pull-модель (RedStone/Pyth)
          </div>
          <FlowNode variant="monitoring" size="sm">Oracle Nodes</FlowNode>
          <Arrow direction="down" label="хранят данные" />
          <FlowNode variant="storage" size="sm">Кэш (off-chain)</FlowNode>
          <Arrow direction="down" label="потребитель прикрепляет к tx" />
          <FlowNode variant="service" size="sm">On-chain Contract</FlowNode>
        </FlowColumn>
      </FlowRow>
    </DiagramContainer>
  );
}
