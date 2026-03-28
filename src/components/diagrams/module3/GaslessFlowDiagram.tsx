/**
 * GaslessFlowDiagram - Classic vs gasless transaction comparison
 *
 * Shows how v5 wallet enables gasless transactions via relayer.
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function GaslessFlowDiagram() {
  return (
    <DiagramContainer title="Классическая vs Gasless-транзакция (v5)" color="emerald">
      <FlowRow gap={32} align="start">
        <FlowColumn gap={10} style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>
            Классическая транзакция
          </div>
          <FlowNode variant="app" size="sm">Пользователь</FlowNode>
          <Arrow direction="down" label="Внешнее сообщение" />
          <FlowRow gap={8}>
            <FlowNode variant="security" size="sm">Кошелёк</FlowNode>
            <Arrow direction="right" />
            <FlowNode variant="service" size="sm">Контракт</FlowNode>
          </FlowRow>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>
            платит газ из своего TON
          </div>
        </FlowColumn>

        <FlowColumn gap={10} style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(129, 230, 217, 0.9)', textAlign: 'center' }}>
            Gasless-транзакция (v5)
          </div>
          <FlowNode variant="app" size="sm">Пользователь</FlowNode>
          <Arrow direction="down" label="Подписанное сообщение" />
          <FlowNode variant="connector" size="sm">Релеер</FlowNode>
          <Arrow direction="down" label="Внутреннее сообщение" />
          <FlowRow gap={8}>
            <FlowNode variant="security" size="sm">Кошелёк</FlowNode>
            <Arrow direction="right" />
            <FlowNode variant="service" size="sm">Контракт</FlowNode>
          </FlowRow>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>
            релеер платит газ
          </div>
        </FlowColumn>
      </FlowRow>
    </DiagramContainer>
  );
}
