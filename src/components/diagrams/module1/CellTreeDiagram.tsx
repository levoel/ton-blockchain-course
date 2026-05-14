/** @jsxImportSource solid-js */
/**
 * CellTreeDiagram - Interactive tree-of-cells visualization
 *
 * Shows TON's cell data model:
 * - Each cell has up to 1023 bits and 4 references
 * - Click to expand details panel with hex preview and cell type
 * - DiagramTooltip on each cell
 */

import { createSignal, type JSX } from 'solid-js';
import { DiagramContainer } from '@primitives/DiagramContainer';
import { DiagramTooltip } from '@primitives/Tooltip';
import { DataBox } from '@primitives/DataBox';
import { colors, glassStyle } from '@primitives/shared';

/* ================================================================== */
/*  Types & Data                                                        */
/* ================================================================== */

interface CellNode {
  id: string;
  label: string;
  tooltip: string;
  bits: number;
  maxBits: number;
  refs: number;
  maxRefs: number;
  cellType: string;
  hexPreview: string;
  children?: CellNode[];
}

const CELL_TREE: CellNode = {
  id: 'root',
  label: 'Contract State',
  tooltip: 'Корневая ячейка контракта. Содержит ссылки на код, данные и библиотеки. Это точка входа при загрузке состояния контракта из блокчейна.',
  bits: 856,
  maxBits: 1023,
  refs: 3,
  maxRefs: 4,
  cellType: 'Ordinary',
  hexPreview: 'b5ee9c72...a1f3d8e0',
  children: [
    {
      id: 'code',
      label: 'Code Cell',
      tooltip: 'Содержит хеш скомпилированного кода контракта (TVM bytecode). Код неизменяем после деплоя, но может быть обновлен через специальные механизмы.',
      bits: 512,
      maxBits: 1023,
      refs: 0,
      maxRefs: 4,
      cellType: 'Ordinary',
      hexPreview: '7f9a3b2c...e4d1f806',
    },
    {
      id: 'data',
      label: 'Data Cell',
      tooltip: 'Хранит изменяемое состояние контракта: баланс, адрес владельца, пользовательские данные. Обновляется при каждой транзакции.',
      bits: 768,
      maxBits: 1023,
      refs: 1,
      maxRefs: 4,
      cellType: 'Ordinary',
      hexPreview: '00000000...5a8f2e91',
      children: [
        {
          id: 'storage',
          label: 'Storage Cell',
          tooltip: 'Вложенные данные контракта. Если данные не помещаются в 1023 бита одной ячейки, они распределяются по дочерним ячейкам через ссылки.',
          bits: 384,
          maxBits: 1023,
          refs: 0,
          maxRefs: 4,
          cellType: 'Ordinary',
          hexPreview: 'c8a0b3e5...12fd7a44',
        },
      ],
    },
    {
      id: 'library',
      label: 'Library Cell',
      tooltip: 'Ссылка на публичную библиотеку в masterchain. Позволяет переиспользовать общий код между контрактами, экономя газ и место в блокчейне.',
      bits: 264,
      maxBits: 1023,
      refs: 0,
      maxRefs: 4,
      cellType: 'Library',
      hexPreview: '02ff...masterchain_lib_hash',
    },
  ],
};

/* ================================================================== */
/*  Cell type colors                                                    */
/* ================================================================== */

const CELL_TYPE_COLORS: Record<string, string> = {
  Ordinary: colors.success,
  'Pruned Branch': colors.warning,
  Library: colors.secondary,
  'Merkle Proof': colors.accent,
  'Merkle Update': colors.info,
};

/* ================================================================== */
/*  Component                                                           */
/* ================================================================== */

export function CellTreeDiagram() {
  const [selectedCell, setSelectedCell] = createSignal<string | null>(null);

  const findCell = (node: CellNode, id: string): CellNode | null => {
    if (node.id === id) return node;
    if (node.children) {
      for (const child of node.children) {
        const found = findCell(child, id);
        if (found) return found;
      }
    }
    return null;
  };

  const selectedData = () => (selectedCell() ? findCell(CELL_TREE, selectedCell()!) : null);

  const renderCell = (node: CellNode, depth: number = 0): JSX.Element => {
    const cellColor = CELL_TYPE_COLORS[node.cellType] || colors.text;
    const isSelected = () => selectedCell() === node.id;
    const bitsPercent = Math.round((node.bits / node.maxBits) * 100);

    return (
      <div style={{ display: 'flex', 'flex-direction': 'column', 'align-items': 'center' }}>
        {/* Cell node */}
        <DiagramTooltip content={node.tooltip} side="bottom">
          <div
            onClick={() => setSelectedCell(isSelected() ? null : node.id)}
            style={{
              ...glassStyle,
              padding: '10px 14px',
              cursor: 'pointer',
              'border-color': isSelected() ? cellColor : cellColor + '30',
              'border-width': isSelected() ? '2px' : '1px',
              background: isSelected() ? cellColor + '20' : cellColor + '08',
              transition: 'all 0.2s ease',
              'min-width': '150px',
              'text-align': 'center',
            }}
          >
            {/* Label */}
            <div style={{
              color: cellColor,
              'font-family': 'monospace',
              'font-size': '12px',
              'font-weight': '600',
              'margin-bottom': '6px',
            }}>
              {node.label}
            </div>

            {/* Bits bar */}
            <div style={{
              display: 'flex',
              'align-items': 'center',
              gap: '6px',
              'font-size': '10px',
              color: colors.textMuted,
              'font-family': 'monospace',
            }}>
              <div style={{
                flex: '1',
                height: '4px',
                'border-radius': '2px',
                background: 'rgba(255,255,255,0.1)',
                overflow: 'hidden',
              }}>
                <div style={{
                  width: `${bitsPercent}%`,
                  height: '100%',
                  'border-radius': '2px',
                  background: cellColor,
                  transition: 'width 0.3s ease',
                }} />
              </div>
              <span>{node.bits}/{node.maxBits} бит</span>
            </div>

            {/* Refs count */}
            <div style={{
              'font-size': '10px',
              color: colors.textMuted,
              'font-family': 'monospace',
              'margin-top': '4px',
            }}>
              {node.refs}/{node.maxRefs} ссылок
            </div>
          </div>
        </DiagramTooltip>

        {/* Connector + children */}
        {node.children && node.children.length > 0 && (
          <>
            <div style={{
              width: '2px',
              height: '16px',
              background: `linear-gradient(to bottom, ${cellColor}40, ${colors.border})`,
            }} />
            <div style={{
              display: 'flex',
              gap: '12px',
              'justify-content': 'center',
              'flex-wrap': 'wrap',
              position: 'relative',
            }}>
              {node.children.length > 1 && (
                <div style={{
                  position: 'absolute',
                  top: '0',
                  left: '15%',
                  right: '15%',
                  height: '2px',
                  background: colors.border,
                }} />
              )}
              {node.children.map((child) => (
                <div style={{ display: 'flex', 'flex-direction': 'column', 'align-items': 'center' }}>
                  {node.children!.length > 1 && (
                    <div style={{ width: '2px', height: '12px', background: colors.border }} />
                  )}
                  {renderCell(child, depth + 1)}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <DiagramContainer title="Дерево ячеек (Tree of Cells)" color="emerald">
      {/* Legend */}
      <div style={{ display: 'flex', gap: '16px', 'justify-content': 'center', 'margin-bottom': '16px', 'font-size': '11px', 'flex-wrap': 'wrap' }}>
        {[
          { label: 'Ordinary', color: CELL_TYPE_COLORS.Ordinary },
          { label: 'Library', color: CELL_TYPE_COLORS.Library },
          { label: 'Merkle Proof', color: CELL_TYPE_COLORS['Merkle Proof'] },
        ].map((item) => (
          <div style={{ display: 'flex', 'align-items': 'center', gap: '4px' }}>
            <div style={{
              width: '10px', height: '10px', 'border-radius': '3px',
              background: item.color + '30', border: `1.5px solid ${item.color}`,
            }} />
            <span style={{ color: colors.textMuted, 'font-family': 'monospace' }}>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Tree */}
      <div style={{
        display: 'flex',
        'justify-content': 'center',
        padding: '8px 0 16px',
        'overflow-x': 'auto',
      }}>
        {renderCell(CELL_TREE)}
      </div>

      {/* Detail panel */}
      {selectedData() && (
        <div style={{
          ...glassStyle,
          padding: '14px 16px',
          'margin-top': '8px',
          'border-left': `3px solid ${CELL_TYPE_COLORS[selectedData()!.cellType] || colors.text}`,
          transition: 'all 0.2s ease',
        }}>
          <div style={{
            'font-family': 'monospace',
            'font-size': '13px',
            'font-weight': '600',
            color: CELL_TYPE_COLORS[selectedData()!.cellType] || colors.text,
            'margin-bottom': '10px',
          }}>
            {selectedData()!.label}
          </div>
          <div style={{ display: 'grid', 'grid-template-columns': 'repeat(auto-fill, minmax(180px, 1fr))', gap: '8px' }}>
            <DataBox label="Тип ячейки" value={selectedData()!.cellType} />
            <DataBox label="Данные" value={`${selectedData()!.bits} / ${selectedData()!.maxBits} бит`} />
            <DataBox label="Ссылки" value={`${selectedData()!.refs} / ${selectedData()!.maxRefs}`} />
            <DataBox label="Hex превью" value={selectedData()!.hexPreview} />
          </div>
        </div>
      )}

      {/* Explanation */}
      <div style={{
        ...glassStyle,
        padding: '10px 14px',
        'margin-top': '12px',
        'font-size': '12px',
        color: colors.textMuted,
        'line-height': '1.6',
      }}>
        Нажмите на ячейку для просмотра деталей. Каждая ячейка содержит до 1023 бит данных и до 4 ссылок на дочерние ячейки. Вся информация в TON хранится в виде дерева ячеек (tree of cells).
      </div>
    </DiagramContainer>
  );
}
