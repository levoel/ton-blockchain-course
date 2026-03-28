/**
 * BlueprintStructureDiagram - Blueprint project directory structure
 *
 * Shows standard Tact project file layout.
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { FlowColumn } from '@primitives/FlowColumn';

const lines = [
  { text: 'my-contract/', indent: 0, bold: true },
  { text: 'contracts/', indent: 1, comment: 'Исходный код контрактов' },
  { text: 'counter.tact', indent: 2, comment: 'Контракт Counter' },
  { text: 'tests/', indent: 1, comment: 'Тесты (Jest + Sandbox)' },
  { text: 'Counter.spec.ts', indent: 2, comment: 'Тесты для Counter' },
  { text: 'scripts/', indent: 1, comment: 'Скрипты деплоя и взаимодействия' },
  { text: 'deployCounter.ts', indent: 2 },
  { text: 'wrappers/', indent: 1, comment: 'TypeScript-обёртки контрактов' },
  { text: 'Counter.ts', indent: 2, comment: 'Wrapper для Counter' },
  { text: 'build/', indent: 1, comment: 'Скомпилированные артефакты (генерируется)' },
  { text: 'blueprint.config.ts', indent: 1, comment: 'Конфигурация Blueprint' },
  { text: 'package.json', indent: 1 },
  { text: 'tsconfig.json', indent: 1 },
];

export function BlueprintStructureDiagram() {
  return (
    <DiagramContainer title="Структура проекта Blueprint" color="emerald">
      <div style={{
        fontFamily: 'monospace',
        fontSize: 13,
        lineHeight: 1.8,
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        {lines.map((line, i) => (
          <div key={i} style={{ paddingLeft: line.indent * 20, display: 'flex', gap: 12 }}>
            <span style={{
              color: line.bold ? 'rgba(129, 230, 217, 0.9)' : 'rgba(255,255,255,0.75)',
              fontWeight: line.bold ? 600 : 400,
            }}>
              {line.indent > 0 ? (i < lines.length - 1 && lines[i + 1]?.indent >= line.indent ? '├── ' : '└── ') : ''}
              {line.text}
            </span>
            {line.comment && (
              <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11 }}>
                # {line.comment}
              </span>
            )}
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}
