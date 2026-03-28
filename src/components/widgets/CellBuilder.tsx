/**
 * CellBuilder - Interactive cell tree constructor widget
 *
 * Lets users build TON cell trees by adding, removing, reparenting,
 * and configuring cells. Enforces TON constraints: max 1023 bits per cell,
 * max 4 references (children) per cell. Supports HTML5 drag-and-drop
 * with a button-based fallback for touch devices.
 *
 * Used in M10 to reinforce cell/BoC concepts from M01.
 */

import { useState, useCallback } from 'react';
import { DiagramContainer } from '@primitives/DiagramContainer';
import { colors, glassStyle } from '@primitives/shared';

/* ================================================================== */
/*  Types                                                              */
/* ================================================================== */

interface CellNode {
  id: string;
  label: string;
  bits: number;        // 0-1023
  cellType: 'Ordinary' | 'Library' | 'Pruned Branch';
  children: CellNode[];
}

const MAX_BITS = 1023;
const MAX_REFS = 4;

let nextId = 1;
function genId(): string {
  return `cell-${nextId++}`;
}

function makeCell(label?: string): CellNode {
  return {
    id: genId(),
    label: label || `Cell ${nextId - 1}`,
    bits: 256,
    cellType: 'Ordinary',
    children: [],
  };
}

/* ================================================================== */
/*  Tree helpers (immutable)                                           */
/* ================================================================== */

function findNode(tree: CellNode, id: string): CellNode | null {
  if (tree.id === id) return tree;
  for (const child of tree.children) {
    const found = findNode(child, id);
    if (found) return found;
  }
  return null;
}

function isDescendant(tree: CellNode, ancestorId: string, nodeId: string): boolean {
  const ancestor = findNode(tree, ancestorId);
  if (!ancestor) return false;
  if (ancestor.id === nodeId) return true;
  return ancestor.children.some((c) => isDescendant(c, c.id, nodeId));
}

function mapTree(tree: CellNode, fn: (node: CellNode) => CellNode): CellNode {
  const mapped = fn(tree);
  return { ...mapped, children: mapped.children.map((c) => mapTree(c, fn)) };
}

function addChild(tree: CellNode, parentId: string): CellNode {
  return mapTree(tree, (node) => {
    if (node.id === parentId && node.children.length < MAX_REFS) {
      return { ...node, children: [...node.children, makeCell()] };
    }
    return node;
  });
}

function removeNode(tree: CellNode, nodeId: string): CellNode {
  if (tree.id === nodeId) return tree; // cannot remove root
  return {
    ...tree,
    children: tree.children
      .filter((c) => c.id !== nodeId)
      .map((c) => removeNode(c, nodeId)),
  };
}

function updateNode(tree: CellNode, nodeId: string, patch: Partial<CellNode>): CellNode {
  return mapTree(tree, (node) => {
    if (node.id === nodeId) return { ...node, ...patch };
    return node;
  });
}

/** Detach node from its current parent and attach to targetId. */
function reparentNode(tree: CellNode, draggedId: string, targetId: string): CellNode {
  if (draggedId === targetId) return tree;
  if (tree.id === draggedId) return tree; // cannot reparent root
  const target = findNode(tree, targetId);
  if (!target || target.children.length >= MAX_REFS) return tree;
  // Prevent reparenting to own descendant
  if (isDescendant(tree, draggedId, targetId)) return tree;
  const dragged = findNode(tree, draggedId);
  if (!dragged) return tree;

  // 1. Remove from current parent
  const withoutDragged = removeNode(tree, draggedId);
  // 2. Add to new parent
  return mapTree(withoutDragged, (node) => {
    if (node.id === targetId) {
      return { ...node, children: [...node.children, dragged] };
    }
    return node;
  });
}

/** Collect all valid reparent targets (< 4 refs, not self/descendant). */
function getValidTargets(tree: CellNode, nodeId: string): CellNode[] {
  const results: CellNode[] = [];
  const collect = (n: CellNode) => {
    if (n.id !== nodeId && n.children.length < MAX_REFS && !isDescendant(tree, nodeId, n.id)) {
      results.push(n);
    }
    n.children.forEach(collect);
  };
  collect(tree);
  return results;
}

/* ================================================================== */
/*  Cell type colors                                                   */
/* ================================================================== */

const CELL_TYPE_COLORS: Record<string, string> = {
  Ordinary: colors.success,
  Library: colors.secondary,
  'Pruned Branch': colors.warning,
};

/* ================================================================== */
/*  Sub-components                                                     */
/* ================================================================== */

function ToolbarButton({
  label,
  onClick,
  disabled,
  variant = 'default',
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'default' | 'danger' | 'muted';
}) {
  const variantColor =
    variant === 'danger' ? colors.danger : variant === 'muted' ? colors.textMuted : colors.accent;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...glassStyle,
        padding: '6px 14px',
        fontSize: 11,
        fontFamily: 'monospace',
        cursor: disabled ? 'not-allowed' : 'pointer',
        color: disabled ? colors.textMuted + '60' : variantColor,
        border: `1px solid ${disabled ? colors.border : variantColor + '40'}`,
        opacity: disabled ? 0.5 : 1,
        transition: 'all 200ms ease',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </button>
  );
}

function BitsBar({ bits, color }: { bits: number; color: string }) {
  const pct = Math.round((bits / MAX_BITS) * 100);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: colors.textMuted, fontFamily: 'monospace' }}>
      <div style={{ flex: 1, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', borderRadius: 2, background: color, transition: 'width 0.3s ease' }} />
      </div>
      <span>{bits}/{MAX_BITS} бит</span>
    </div>
  );
}

/* ================================================================== */
/*  TreeNodeView                                                       */
/* ================================================================== */

function TreeNodeView({
  node,
  isRoot,
  selectedId,
  draggedId,
  onSelect,
  onDragStart,
  onDrop,
}: {
  node: CellNode;
  isRoot: boolean;
  selectedId: string | null;
  draggedId: string | null;
  onSelect: (id: string) => void;
  onDragStart: (id: string) => void;
  onDrop: (targetId: string) => void;
}) {
  const [dragOver, setDragOver] = useState(false);
  const cellColor = CELL_TYPE_COLORS[node.cellType] || colors.text;
  const isSelected = selectedId === node.id;
  const canDrop = draggedId !== null && draggedId !== node.id && node.children.length < MAX_REFS;

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      if (!canDrop) return;
      e.preventDefault();
      e.stopPropagation();
      setDragOver(true);
    },
    [canDrop],
  );

  const handleDragLeave = useCallback(() => setDragOver(false), []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragOver(false);
      if (canDrop) onDrop(node.id);
    },
    [canDrop, node.id, onDrop],
  );

  const handleDragStart = useCallback(
    (e: React.DragEvent) => {
      if (isRoot) {
        e.preventDefault();
        return;
      }
      e.stopPropagation();
      onDragStart(node.id);
    },
    [isRoot, node.id, onDragStart],
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Cell node */}
      <div
        draggable={!isRoot}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => onSelect(node.id)}
        style={{
          ...glassStyle,
          padding: '8px 12px',
          cursor: 'pointer',
          borderColor: dragOver ? colors.accent : isSelected ? cellColor : cellColor + '30',
          borderWidth: isSelected || dragOver ? 2 : 1,
          background: dragOver
            ? colors.accent + '20'
            : isSelected
              ? cellColor + '20'
              : cellColor + '08',
          transition: 'all 0.2s ease',
          minWidth: 120,
          textAlign: 'center',
          userSelect: 'none',
        }}
      >
        <div
          style={{
            color: cellColor,
            fontFamily: 'monospace',
            fontSize: 11,
            fontWeight: 600,
            marginBottom: 4,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            maxWidth: 110,
          }}
        >
          {node.label}
        </div>
        <BitsBar bits={node.bits} color={cellColor} />
        <div style={{ fontSize: 10, color: colors.textMuted, fontFamily: 'monospace', marginTop: 3 }}>
          {node.children.length}/{MAX_REFS} ссылок
        </div>
      </div>

      {/* Connector + children */}
      {node.children.length > 0 && (
        <>
          <div style={{ width: 2, height: 14, background: `linear-gradient(to bottom, ${cellColor}40, ${colors.border})` }} />
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
            {node.children.length > 1 && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '15%',
                  right: '15%',
                  height: 2,
                  background: colors.border,
                }}
              />
            )}
            {node.children.map((child) => (
              <div key={child.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {node.children.length > 1 && (
                  <div style={{ width: 2, height: 10, background: colors.border }} />
                )}
                <TreeNodeView
                  node={child}
                  isRoot={false}
                  selectedId={selectedId}
                  draggedId={draggedId}
                  onSelect={onSelect}
                  onDragStart={onDragStart}
                  onDrop={onDrop}
                />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ================================================================== */
/*  CellBuilder (main export)                                          */
/* ================================================================== */

const INITIAL_TREE: CellNode = {
  id: 'root',
  label: 'Root',
  bits: 512,
  cellType: 'Ordinary',
  children: [],
};

export function CellBuilder() {
  const [tree, setTree] = useState<CellNode>(INITIAL_TREE);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [moveMode, setMoveMode] = useState(false);

  const selected = selectedId ? findNode(tree, selectedId) : null;
  const canAddChild = selected !== null && selected.children.length < MAX_REFS;
  const canRemove = selected !== null && selected.id !== 'root';

  /* ---- Actions ---- */

  const handleAdd = useCallback(() => {
    if (!selectedId) return;
    setTree((t) => addChild(t, selectedId));
  }, [selectedId]);

  const handleRemove = useCallback(() => {
    if (!selectedId || selectedId === 'root') return;
    setTree((t) => removeNode(t, selectedId));
    setSelectedId(null);
  }, [selectedId]);

  const handleReset = useCallback(() => {
    nextId = 1;
    setTree({ ...INITIAL_TREE, id: 'root', children: [] });
    setSelectedId(null);
    setDraggedId(null);
    setMoveMode(false);
  }, []);

  const handleSelect = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
    setMoveMode(false);
  }, []);

  const handleDragStart = useCallback((id: string) => {
    setDraggedId(id);
  }, []);

  const handleDrop = useCallback(
    (targetId: string) => {
      if (!draggedId) return;
      setTree((t) => reparentNode(t, draggedId, targetId));
      setDraggedId(null);
    },
    [draggedId],
  );

  const handleDragEnd = useCallback(() => {
    setDraggedId(null);
  }, []);

  /* Touch fallback: move selected to target */
  const handleMoveToTarget = useCallback(
    (targetId: string) => {
      if (!selectedId) return;
      setTree((t) => reparentNode(t, selectedId, targetId));
      setMoveMode(false);
    },
    [selectedId],
  );

  const validTargets = moveMode && selectedId ? getValidTargets(tree, selectedId) : [];

  return (
    <DiagramContainer title="Cell Builder" color="emerald">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} onDragEnd={handleDragEnd}>
        {/* Toolbar */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          <ToolbarButton label="+ Добавить ячейку" onClick={handleAdd} disabled={!canAddChild} />
          <ToolbarButton label="Удалить" onClick={handleRemove} disabled={!canRemove} variant="danger" />
          {canRemove && (
            <ToolbarButton
              label={moveMode ? 'Отмена' : 'Переместить в...'}
              onClick={() => setMoveMode((m) => !m)}
              variant="muted"
            />
          )}
          <ToolbarButton label="Сброс" onClick={handleReset} variant="muted" />
        </div>

        {/* Move-to target list (touch fallback) */}
        {moveMode && validTargets.length > 0 && (
          <div
            style={{
              ...glassStyle,
              padding: '8px 12px',
              border: `1px solid ${colors.accent}30`,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div style={{ fontSize: 10, color: colors.textMuted, fontFamily: 'monospace', marginBottom: 2 }}>
              Выберите нового родителя:
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {validTargets.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleMoveToTarget(t.id)}
                  style={{
                    ...glassStyle,
                    padding: '4px 10px',
                    fontSize: 11,
                    fontFamily: 'monospace',
                    cursor: 'pointer',
                    color: colors.accent,
                    border: `1px solid ${colors.accent}40`,
                  }}
                >
                  {t.label} ({t.children.length}/{MAX_REFS})
                </button>
              ))}
            </div>
          </div>
        )}
        {moveMode && validTargets.length === 0 && (
          <div style={{ fontSize: 11, color: colors.textMuted, textAlign: 'center', fontFamily: 'monospace' }}>
            Нет доступных целей для перемещения.
          </div>
        )}

        {/* Tree */}
        <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0', overflowX: 'auto' }}>
          <TreeNodeView
            node={tree}
            isRoot={true}
            selectedId={selectedId}
            draggedId={draggedId}
            onSelect={handleSelect}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
          />
        </div>

        {/* Editor panel */}
        {selected && (
          <div
            style={{
              ...glassStyle,
              padding: '12px 14px',
              borderLeft: `3px solid ${CELL_TYPE_COLORS[selected.cellType] || colors.text}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 600, color: CELL_TYPE_COLORS[selected.cellType] || colors.text }}>
              Редактирование: {selected.label}
            </div>

            {/* Label input */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <label style={{ fontSize: 10, color: colors.textMuted, fontFamily: 'monospace', minWidth: 60 }}>Имя</label>
              <input
                type="text"
                value={selected.label}
                onChange={(e) => setTree((t) => updateNode(t, selected.id, { label: e.target.value }))}
                style={{
                  ...glassStyle,
                  flex: 1,
                  padding: '6px 10px',
                  fontSize: 12,
                  fontFamily: 'monospace',
                  color: colors.text,
                  border: `1px solid ${colors.border}`,
                  outline: 'none',
                  background: 'rgba(255,255,255,0.03)',
                }}
              />
            </div>

            {/* Bits slider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <label style={{ fontSize: 10, color: colors.textMuted, fontFamily: 'monospace', minWidth: 60 }}>Биты</label>
              <input
                type="range"
                min={0}
                max={MAX_BITS}
                value={selected.bits}
                onChange={(e) =>
                  setTree((t) => updateNode(t, selected.id, { bits: Number(e.target.value) }))
                }
                style={{ flex: 1, accentColor: CELL_TYPE_COLORS[selected.cellType] || colors.success }}
              />
              <span style={{ fontSize: 11, fontFamily: 'monospace', color: colors.text, minWidth: 70, textAlign: 'right' }}>
                {selected.bits} / {MAX_BITS}
              </span>
            </div>

            {/* Cell type dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <label style={{ fontSize: 10, color: colors.textMuted, fontFamily: 'monospace', minWidth: 60 }}>Тип</label>
              <select
                value={selected.cellType}
                onChange={(e) =>
                  setTree((t) =>
                    updateNode(t, selected.id, {
                      cellType: e.target.value as CellNode['cellType'],
                    }),
                  )
                }
                style={{
                  ...glassStyle,
                  padding: '6px 10px',
                  fontSize: 12,
                  fontFamily: 'monospace',
                  color: colors.text,
                  border: `1px solid ${colors.border}`,
                  outline: 'none',
                  background: 'rgba(30,41,59,0.9)',
                  cursor: 'pointer',
                }}
              >
                <option value="Ordinary">Ordinary</option>
                <option value="Library">Library</option>
                <option value="Pruned Branch">Pruned Branch</option>
              </select>
            </div>

            {/* Constraints summary */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <div
                style={{
                  ...glassStyle,
                  padding: '6px 10px',
                  fontSize: 10,
                  fontFamily: 'monospace',
                  color: selected.bits >= MAX_BITS ? colors.danger : colors.textMuted,
                  border: `1px solid ${selected.bits >= MAX_BITS ? colors.danger + '40' : colors.border}`,
                }}
              >
                Биты: {selected.bits}/{MAX_BITS} {selected.bits >= MAX_BITS ? '(макс!)' : ''}
              </div>
              <div
                style={{
                  ...glassStyle,
                  padding: '6px 10px',
                  fontSize: 10,
                  fontFamily: 'monospace',
                  color: selected.children.length >= MAX_REFS ? colors.danger : colors.textMuted,
                  border: `1px solid ${selected.children.length >= MAX_REFS ? colors.danger + '40' : colors.border}`,
                }}
              >
                Ссылки: {selected.children.length}/{MAX_REFS}{' '}
                {selected.children.length >= MAX_REFS ? '(макс!)' : ''}
              </div>
            </div>
          </div>
        )}

        {/* Empty state / hint */}
        {!selected && (
          <div
            style={{
              ...glassStyle,
              padding: '12px 14px',
              fontSize: 11,
              color: colors.textMuted,
              textAlign: 'center',
              lineHeight: 1.6,
              border: `1px solid ${colors.border}`,
            }}
          >
            Нажмите на ячейку, чтобы выбрать её. Добавляйте дочерние ячейки (до 4 ссылок),
            настраивайте биты (до 1023) и перетаскивайте ячейки для изменения структуры дерева.
          </div>
        )}

        {/* Key insight */}
        <div
          style={{
            fontSize: 11,
            color: colors.accent,
            textAlign: 'center',
            lineHeight: 1.5,
            padding: '8px 12px',
            ...glassStyle,
            border: `1px solid ${colors.accent}20`,
          }}
        >
          Каждая ячейка TON хранит до 1023 бит данных и до 4 ссылок на дочерние ячейки.
          Все данные в блокчейне TON организованы как деревья ячеек (Bag of Cells).
        </div>
      </div>
    </DiagramContainer>
  );
}
