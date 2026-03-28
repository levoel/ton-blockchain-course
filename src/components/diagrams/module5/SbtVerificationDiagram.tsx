/**
 * SbtVerificationDiagram - SBT verification steps
 */

import { DiagramContainer } from '@primitives/DiagramContainer';

const steps = [
  { label: '1. Знаем collection + index' },
  { label: '2. Вычисляем адрес SBT Item' },
  { label: '3. Запрашиваем get_nft_data()' },
  { label: '4. owner == кошелёк? → ДА' },
  { label: '5. revoked_at == 0? → ДА' },
  { label: 'Результат: SBT действителен', last: true },
];

export function SbtVerificationDiagram() {
  return (
    <DiagramContainer title="Верификация SBT" color="emerald">
      <div style={{
        fontFamily: 'monospace',
        fontSize: 12,
        lineHeight: 1.8,
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        {steps.map((step, i) => (
          <div key={i} style={{
            color: step.last ? 'rgba(52, 211, 153, 0.9)' : 'rgba(255,255,255,0.7)',
            fontWeight: step.last ? 600 : 400,
          }}>
            {step.last ? '└── ' : '├── '}{step.label}
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}
