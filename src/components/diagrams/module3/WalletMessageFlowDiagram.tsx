/** @jsxImportSource solid-js */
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
            <div style={{ 'font-weight': '600' }}>Пользователь</div>
            <div style={{ 'font-size': '11px', opacity: '0.7' }}>(приложение)</div>
          </FlowNode>

          <Arrow direction="right" label="Внешнее сообщение (подписанное)" />

          <FlowNode variant="security" size="lg">
            <div style={{ 'font-weight': '600', 'margin-bottom': '6px' }}>Кошелёк-контракт</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'text-align': 'left' }}>1. Проверить подпись</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'text-align': 'left' }}>2. Проверить seqno</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'text-align': 'left' }}>3. Проверить valid_until</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'text-align': 'left' }}>4. Увеличить seqno</div>
            <div style={{ 'font-size': '11px', opacity: '0.8', 'text-align': 'left' }}>5. Отправить внутренние сообщения</div>
          </FlowNode>
        </FlowRow>

        <div style={{ 'text-align': 'center', 'font-size': '12px', color: 'rgba(255,255,255,0.5)' }}>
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
