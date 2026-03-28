/**
 * CellTreeDiagram - Interactive tree-of-cells visualization
 *
 * Shows TON's cell data model:
 * - Each cell has up to 1023 bits and 4 references
 * - Click to expand details panel with hex preview and cell type
 * - DiagramTooltip on each cell
 */

import { useState } from 'react';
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
  const [selectedCell, setSelectedCell] = useState<string | null>(null);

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

  const selectedData = selectedCell ? findCell(CELL_TREE, selectedCell) : null;

  const renderCell = (node: CellNode, depth: number = 0): React.ReactNode => {
    const cellColor = CELL_TYPE_COLORS[node.cellType] || colors.text;
    const isSelected = selectedCell === node.id;
    const bitsPercent = Math.round((node.bits / node.maxBits) * 100);

    return (
      <div key={node.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Cell node */}
        <DiagramTooltip content={node.tooltip} side="bottom">
          <div
            onClick={() => setSelectedCell(isSelected ? null : node.id)}
            style={{
              ...glassStyle,
              padding: '10px 14px',
              cursor: 'pointer',
              borderColor: isSelected ? cellColor : cellColor + '30',
              borderWidth: isSelected ? 2 : 1,
              background: isSelected ? cellColor + '20' : cellColor + '08',
              transition: 'all 0.2s ease',
              minWidth: 150,
              textAlign: 'center',
            }}
          >
            {/* Label */}
            <div style={{
              color: cellColor,
              fontFamily: 'monospace',
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 6,
            }}>
              {node.label}
            </div>

            {/* Bits bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 10,
              color: colors.textMuted,
              fontFamily: 'monospace',
            }}>
              <div style={{
                flex: 1,
                height: 4,
                borderRadius: 2,
                background: 'rgba(255,255,255,0.1)',
                overflow: 'hidden',
              }}>
                <div style={{
                  width: `${bitsPercent}%`,
                  height: '100%',
                  borderRadius: 2,
                  background: cellColor,
                  transition: 'width 0.3s ease',
                }} />
              </div>
              <span>{node.bits}/{node.maxBits} бит</span>
            </div>

            {/* Refs count */}
            <div style={{
              fontSize: 10,
              color: colors.textMuted,
              fontFamily: 'monospace',
              marginTop: 4,
            }}>
              {node.refs}/{node.maxRefs} ссылок
            </div>
          </div>
        </DiagramTooltip>

        {/* Connector + children */}
        {node.children && node.children.length > 0 && (
          <>
            <div style={{
              width: 2,
              height: 16,
              background: `linear-gradient(to bottom, ${cellColor}40, ${colors.border})`,
            }} />
            <div style={{
              display: 'flex',
              gap: 12,
              justifyContent: 'center',
              flexWrap: 'wrap',
              position: 'relative',
            }}>
              {node.children.length > 1 && (
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: '15%',
                  right: '15%',
                  height: 2,
                  background: colors.border,
                }} />
              )}
              {node.children.map((child) => (
                <div key={child.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  {node.children!.length > 1 && (
                    <div style={{ width: 2, height: 12, background: colors.border }} />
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
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 16, fontSize: 11, flexWrap: 'wrap' }}>
        {[
          { label: 'Ordinary', color: CELL_TYPE_COLORS.Ordinary },
          { label: 'Library', color: CELL_TYPE_COLORS.Library },
          { label: 'Merkle Proof', color: CELL_TYPE_COLORS['Merkle Proof'] },
        ].map((item) => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{
              width: 10, height: 10, borderRadius: 3,
              background: item.color + '30', border: `1.5px solid ${item.color}`,
            }} />
            <span style={{ color: colors.textMuted, fontFamily: 'monospace' }}>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Tree */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        padding: '8px 0 16px',
        overflowX: 'auto',
      }}>
        {renderCell(CELL_TREE)}
      </div>

      {/* Detail panel */}
      {selectedData && (
        <div style={{
          ...glassStyle,
          padding: '14px 16px',
          marginTop: 8,
          borderLeft: `3px solid ${CELL_TYPE_COLORS[selectedData.cellType] || colors.text}`,
          transition: 'all 0.2s ease',
        }}>
          <div style={{
            fontFamily: 'monospace',
            fontSize: 13,
            fontWeight: 600,
            color: CELL_TYPE_COLORS[selectedData.cellType] || colors.text,
            marginBottom: 10,
          }}>
            {selectedData.label}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 8 }}>
            <DataBox label="Тип ячейки" value={selectedData.cellType} />
            <DataBox label="Данные" value={`${selectedData.bits} / ${selectedData.maxBits} бит`} />
            <DataBox label="Ссылки" value={`${selectedData.refs} / ${selectedData.maxRefs}`} />
            <DataBox label="Hex превью" value={selectedData.hexPreview} />
          </div>
        </div>
      )}

      {/* Explanation */}
      <div style={{
        ...glassStyle,
        padding: '10px 14px',
        marginTop: 12,
        fontSize: 12,
        color: colors.textMuted,
        lineHeight: 1.6,
      }}>
        Нажмите на ячейку для просмотра деталей. Каждая ячейка содержит до 1023 бит данных и до 4 ссылок на дочерние ячейки. Вся информация в TON хранится в виде дерева ячеек (tree of cells).
      </div>
    </DiagramContainer>
  );
}
