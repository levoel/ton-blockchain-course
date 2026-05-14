/** @jsxImportSource solid-js */
/**
 * ContractVerificationDiagram - Verification process flow
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowNode } from '@primitives/FlowNode';
import { Arrow } from '@primitives/Arrow';
import { FlowRow } from '@primitives/FlowRow';
import { FlowColumn } from '@primitives/FlowColumn';

export function ContractVerificationDiagram() {
  return (
    <DiagramContainer title="Процесс верификации контракта" color="emerald">
      <FlowColumn gap={10}>
        <FlowNode variant="compute" size="md">
          <div style={{ 'font-weight': '600' }}>Исходный код + Версия компилятора + Настройки</div>
        </FlowNode>
        <Arrow direction="down" />
        <FlowNode variant="connector" size="sm">Компиляция</FlowNode>
        <Arrow direction="down" />
        <FlowNode variant="storage" size="sm">Code Cell Hash (результат)</FlowNode>
        <Arrow direction="down" />
        <FlowNode variant="service" size="md">
          <div style={{ 'font-weight': '600' }}>Сравнение с on-chain байткодом контракта</div>
        </FlowNode>
        <Arrow direction="down" />
        <FlowRow gap={16}>
          <FlowNode variant="connector" size="sm">
            <span style={{ color: 'rgba(52, 211, 153, 0.9)' }}>Совпадает → Verified ✓</span>
          </FlowNode>
          <FlowNode variant="app" size="sm">
            <span style={{ color: 'rgba(244, 63, 94, 0.9)' }}>Не совпадает → Failed ✗</span>
          </FlowNode>
        </FlowRow>
      </FlowColumn>
    </DiagramContainer>
  );
}

/**
 * DeployVerifyFlowDiagram - Deploy → test → verify pipeline
 */

export function DeployVerifyFlowDiagram() {
  const steps = [
    { label: '1. Deploy to testnet', variant: 'compute' as const },
    { label: '2. Тестирование на testnet', variant: 'service' as const },
    { label: '3. Deploy to mainnet', variant: 'compute' as const },
    { label: '4. Верификация (сразу после деплоя!)', variant: 'connector' as const },
    { label: '5. Проверка на эксплорере', variant: 'app' as const },
  ];

  return (
    <DiagramContainer title="Пайплайн: деплой → верификация" color="blue">
      <FlowColumn gap={8}>
        {steps.map((step, i) => (
          <FlowColumn gap={8}>
            <FlowNode variant={step.variant} size="sm" style={{ width: '100%' }}>
              {step.label}
            </FlowNode>
            {i < steps.length - 1 && <Arrow direction="down" />}
          </FlowColumn>
        ))}
      </FlowColumn>
    </DiagramContainer>
  );
}
