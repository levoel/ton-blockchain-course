/**
 * WalletMessageFlowDiagram - Wallet contract message processing
 *
 * Shows: User → external message → Wallet contract (verify, send) → target contracts.
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function WalletMessageFlowDiagram() {
  return (
    <DiagramContainer title="Поток обработки сообщений кошелька" color="blue">
      <FlowColumn gap={16}>
        <FlowRow gap={24}>
          <FlowNode variant="app" size="md">
            <div style={{ fontWeight: 600 }}>Пользователь</div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>(приложение)</div>
          </FlowNode>

          <Arrow direction="right" label="Внешнее сообщение (подписанное)" />

          <FlowNode variant="security" size="lg">
            <div style={{ fontWeight: 600, marginBottom: 6 }}>Кошелёк-контракт</div>
            <div style={{ fontSize: 11, opacity: 0.8, textAlign: 'left' }}>1. Проверить подпись</div>
            <div style={{ fontSize: 11, opacity: 0.8, textAlign: 'left' }}>2. Проверить seqno</div>
            <div style={{ fontSize: 11, opacity: 0.8, textAlign: 'left' }}>3. Проверить valid_until</div>
            <div style={{ fontSize: 11, opacity: 0.8, textAlign: 'left' }}>4. Увеличить seqno</div>
            <div style={{ fontSize: 11, opacity: 0.8, textAlign: 'left' }}>5. Отправить внутренние сообщения</div>
          </FlowNode>
        </FlowRow>

        <div style={{ textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
          Внутренние сообщения (до 4 или 255)
        </div>
        <Arrow direction="down" />

        <FlowRow gap={12}>
          <FlowNode variant="service" size="sm">Контракт A</FlowNode>
          <FlowNode variant="service" size="sm">Контракт B</FlowNode>
          <FlowNode variant="service" size="sm">Контракт C</FlowNode>
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}
