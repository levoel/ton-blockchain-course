/** @jsxImportSource solid-js */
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

import { createSignal } from 'solid-js';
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

interface ToolbarButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'default' | 'danger' | 'muted';
}

function ToolbarButton(props: ToolbarButtonProps) {
  const variantColor = () =>
    props.variant === 'danger' ? colors.danger : props.variant === 'muted' ? colors.textMuted : colors.accent;
  return (
    <button
      onClick={props.onClick}
      disabled={props.disabled}
      style={{
        ...glassStyle,
        padding: '6px 14px',
        'font-size': '11px',
        'font-family': 'monospace',
        cursor: props.disabled ? 'not-allowed' : 'pointer',
        color: props.disabled ? colors.textMuted + '60' : variantColor(),
        border: `1px solid ${props.disabled ? colors.border : variantColor() + '40'}`,
        opacity: props.disabled ? '0.5' : '1',
        transition: 'all 200ms ease',
        'white-space': 'nowrap',
      }}
    >
      {props.label}
    </button>
  );
}

function BitsBar(props: { bits: number; color: string }) {
  const pct = () => Math.round((props.bits / MAX_BITS) * 100);
  return (
    <div style={{ display: 'flex', 'align-items': 'center', gap: '6px', 'font-size': '10px', color: colors.textMuted, 'font-family': 'monospace' }}>
      <div style={{ flex: '1', height: '4px', 'border-radius': '2px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
        <div style={{ width: `${pct()}%`, height: '100%', 'border-radius': '2px', background: props.color, transition: 'width 0.3s ease' }} />
      </div>
      <span>{props.bits}/{MAX_BITS} бит</span>
    </div>
  );
}

/* ================================================================== */
/*  TreeNodeView                                                       */
/* ================================================================== */

interface TreeNodeViewProps {
  node: CellNode;
  isRoot: boolean;
  selectedId: string | null;
  draggedId: string | null;
  onSelect: (id: string) => void;
  onDragStart: (id: string) => void;
  onDrop: (targetId: string) => void;
}

function TreeNodeView(props: TreeNodeViewProps) {
  const [dragOver, setDragOver] = createSignal(false);
  const cellColor = () => CELL_TYPE_COLORS[props.node.cellType] || colors.text;
  const isSelected = () => props.selectedId === props.node.id;
  const canDrop = () =>
    props.draggedId !== null && props.draggedId !== props.node.id && props.node.children.length < MAX_REFS;

  const handleDragOver = (e: DragEvent) => {
    if (!canDrop()) return;
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    if (canDrop()) props.onDrop(props.node.id);
  };

  const handleDragStart = (e: DragEvent) => {
    if (props.isRoot) {
      e.preventDefault();
      return;
    }
    e.stopPropagation();
    props.onDragStart(props.node.id);
  };

  return (
    <div style={{ display: 'flex', 'flex-direction': 'column', 'align-items': 'center' }}>
      {/* Cell node */}
      <div
        draggable={!props.isRoot}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => props.onSelect(props.node.id)}
        style={{
          ...glassStyle,
          padding: '8px 12px',
          cursor: 'pointer',
          'border-color': dragOver() ? colors.accent : isSelected() ? cellColor() : cellColor() + '30',
          'border-width': isSelected() || dragOver() ? '2px' : '1px',
          background: dragOver()
            ? colors.accent + '20'
            : isSelected()
              ? cellColor() + '20'
              : cellColor() + '08',
          transition: 'all 0.2s ease',
          'min-width': '120px',
          'text-align': 'center',
          'user-select': 'none',
        }}
      >
        <div
          style={{
            color: cellColor(),
            'font-family': 'monospace',
            'font-size': '11px',
            'font-weight': '600',
            'margin-bottom': '4px',
            overflow: 'hidden',
            'text-overflow': 'ellipsis',
            'white-space': 'nowrap',
            'max-width': '110px',
          }}
        >
          {props.node.label}
        </div>
        <BitsBar bits={props.node.bits} color={cellColor()} />
        <div style={{ 'font-size': '10px', color: colors.textMuted, 'font-family': 'monospace', 'margin-top': '3px' }}>
          {props.node.children.length}/{MAX_REFS} ссылок
        </div>
      </div>

      {/* Connector + children */}
      {props.node.children.length > 0 && (
        <>
          <div style={{ width: '2px', height: '14px', background: `linear-gradient(to bottom, ${cellColor()}40, ${colors.border})` }} />
          <div style={{ display: 'flex', gap: '10px', 'justify-content': 'center', 'flex-wrap': 'wrap', position: 'relative' }}>
            {props.node.children.length > 1 && (
              <div
                style={{
                  position: 'absolute',
                  top: '0',
                  left: '15%',
                  right: '15%',
                  height: '2px',
                  background: colors.border,
                }}
              />
            )}
            {props.node.children.map((child) => (
              <div style={{ display: 'flex', 'flex-direction': 'column', 'align-items': 'center' }}>
                {props.node.children.length > 1 && (
                  <div style={{ width: '2px', height: '10px', background: colors.border }} />
                )}
                <TreeNodeView
                  node={child}
                  isRoot={false}
                  selectedId={props.selectedId}
                  draggedId={props.draggedId}
                  onSelect={props.onSelect}
                  onDragStart={props.onDragStart}
                  onDrop={props.onDrop}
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
  const [tree, setTree] = createSignal<CellNode>(INITIAL_TREE);
  const [selectedId, setSelectedId] = createSignal<string | null>(null);
  const [draggedId, setDraggedId] = createSignal<string | null>(null);
  const [moveMode, setMoveMode] = createSignal(false);

  const selected = () => (selectedId() ? findNode(tree(), selectedId()!) : null);
  const canAddChild = () => selected() !== null && selected()!.children.length < MAX_REFS;
  const canRemove = () => selected() !== null && selected()!.id !== 'root';

  /* ---- Actions ---- */

  const handleAdd = () => {
    if (!selectedId()) return;
    setTree((t) => addChild(t, selectedId()!));
  };

  const handleRemove = () => {
    if (!selectedId() || selectedId() === 'root') return;
    setTree((t) => removeNode(t, selectedId()!));
    setSelectedId(null);
  };

  const handleReset = () => {
    nextId = 1;
    setTree({ ...INITIAL_TREE, id: 'root', children: [] });
    setSelectedId(null);
    setDraggedId(null);
    setMoveMode(false);
  };

  const handleSelect = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
    setMoveMode(false);
  };

  const handleDragStart = (id: string) => {
    setDraggedId(id);
  };

  const handleDrop = (targetId: string) => {
    if (!draggedId()) return;
    setTree((t) => reparentNode(t, draggedId()!, targetId));
    setDraggedId(null);
  };

  const handleDragEnd = () => {
    setDraggedId(null);
  };

  /* Touch fallback: move selected to target */
  const handleMoveToTarget = (targetId: string) => {
    if (!selectedId()) return;
    setTree((t) => reparentNode(t, selectedId()!, targetId));
    setMoveMode(false);
  };

  const validTargets = () => (moveMode() && selectedId() ? getValidTargets(tree(), selectedId()!) : []);

  return (
    <DiagramContainer title="Cell Builder" color="emerald">
      <div style={{ display: 'flex', 'flex-direction': 'column', gap: '12px' }} onDragEnd={handleDragEnd}>
        {/* Toolbar */}
        <div style={{ display: 'flex', gap: '8px', 'flex-wrap': 'wrap', 'justify-content': 'center' }}>
          <ToolbarButton label="+ Добавить ячейку" onClick={handleAdd} disabled={!canAddChild()} />
          <ToolbarButton label="Удалить" onClick={handleRemove} disabled={!canRemove()} variant="danger" />
          {canRemove() && (
            <ToolbarButton
              label={moveMode() ? 'Отмена' : 'Переместить в...'}
              onClick={() => setMoveMode((m) => !m)}
              variant="muted"
            />
          )}
          <ToolbarButton label="Сброс" onClick={handleReset} variant="muted" />
        </div>

        {/* Move-to target list (touch fallback) */}
        {moveMode() && validTargets().length > 0 && (
          <div
            style={{
              ...glassStyle,
              padding: '8px 12px',
              border: `1px solid ${colors.accent}30`,
              display: 'flex',
              'flex-direction': 'column',
              gap: '4px',
            }}
          >
            <div style={{ 'font-size': '10px', color: colors.textMuted, 'font-family': 'monospace', 'margin-bottom': '2px' }}>
              Выберите нового родителя:
            </div>
            <div style={{ display: 'flex', gap: '6px', 'flex-wrap': 'wrap' }}>
              {validTargets().map((t) => (
                <button
                  onClick={() => handleMoveToTarget(t.id)}
                  style={{
                    ...glassStyle,
                    padding: '4px 10px',
                    'font-size': '11px',
                    'font-family': 'monospace',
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
        {moveMode() && validTargets().length === 0 && (
          <div style={{ 'font-size': '11px', color: colors.textMuted, 'text-align': 'center', 'font-family': 'monospace' }}>
            Нет доступных целей для перемещения.
          </div>
        )}

        {/* Tree */}
        <div style={{ display: 'flex', 'justify-content': 'center', padding: '8px 0', 'overflow-x': 'auto' }}>
          <TreeNodeView
            node={tree()}
            isRoot={true}
            selectedId={selectedId()}
            draggedId={draggedId()}
            onSelect={handleSelect}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
          />
        </div>

        {/* Editor panel */}
        {selected() && (
          <div
            style={{
              ...glassStyle,
              padding: '12px 14px',
              'border-left': `3px solid ${CELL_TYPE_COLORS[selected()!.cellType] || colors.text}`,
              display: 'flex',
              'flex-direction': 'column',
              gap: '10px',
            }}
          >
            <div style={{ 'font-family': 'monospace', 'font-size': '12px', 'font-weight': '600', color: CELL_TYPE_COLORS[selected()!.cellType] || colors.text }}>
              Редактирование: {selected()!.label}
            </div>

            {/* Label input */}
            <div style={{ display: 'flex', 'align-items': 'center', gap: '8px' }}>
              <label style={{ 'font-size': '10px', color: colors.textMuted, 'font-family': 'monospace', 'min-width': '60px' }}>Имя</label>
              <input
                type="text"
                value={selected()!.label}
                onInput={(e) => setTree((t) => updateNode(t, selected()!.id, { label: e.currentTarget.value }))}
                style={{
                  ...glassStyle,
                  flex: '1',
                  padding: '6px 10px',
                  'font-size': '12px',
                  'font-family': 'monospace',
                  color: colors.text,
                  border: `1px solid ${colors.border}`,
                  outline: 'none',
                  background: 'rgba(255,255,255,0.03)',
                }}
              />
            </div>

            {/* Bits slider */}
            <div style={{ display: 'flex', 'align-items': 'center', gap: '8px' }}>
              <label style={{ 'font-size': '10px', color: colors.textMuted, 'font-family': 'monospace', 'min-width': '60px' }}>Биты</label>
              <input
                type="range"
                min={0}
                max={MAX_BITS}
                value={selected()!.bits}
                onInput={(e) =>
                  setTree((t) => updateNode(t, selected()!.id, { bits: Number(e.currentTarget.value) }))
                }
                style={{ flex: '1', 'accent-color': CELL_TYPE_COLORS[selected()!.cellType] || colors.success }}
              />
              <span style={{ 'font-size': '11px', 'font-family': 'monospace', color: colors.text, 'min-width': '70px', 'text-align': 'right' }}>
                {selected()!.bits} / {MAX_BITS}
              </span>
            </div>

            {/* Cell type dropdown */}
            <div style={{ display: 'flex', 'align-items': 'center', gap: '8px' }}>
              <label style={{ 'font-size': '10px', color: colors.textMuted, 'font-family': 'monospace', 'min-width': '60px' }}>Тип</label>
              <select
                value={selected()!.cellType}
                onChange={(e) =>
                  setTree((t) =>
                    updateNode(t, selected()!.id, {
                      cellType: e.currentTarget.value as CellNode['cellType'],
                    }),
                  )
                }
                style={{
                  ...glassStyle,
                  padding: '6px 10px',
                  'font-size': '12px',
                  'font-family': 'monospace',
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
            <div style={{ display: 'flex', gap: '12px', 'flex-wrap': 'wrap' }}>
              <div
                style={{
                  ...glassStyle,
                  padding: '6px 10px',
                  'font-size': '10px',
                  'font-family': 'monospace',
                  color: selected()!.bits >= MAX_BITS ? colors.danger : colors.textMuted,
                  border: `1px solid ${selected()!.bits >= MAX_BITS ? colors.danger + '40' : colors.border}`,
                }}
              >
                Биты: {selected()!.bits}/{MAX_BITS} {selected()!.bits >= MAX_BITS ? '(макс!)' : ''}
              </div>
              <div
                style={{
                  ...glassStyle,
                  padding: '6px 10px',
                  'font-size': '10px',
                  'font-family': 'monospace',
                  color: selected()!.children.length >= MAX_REFS ? colors.danger : colors.textMuted,
                  border: `1px solid ${selected()!.children.length >= MAX_REFS ? colors.danger + '40' : colors.border}`,
                }}
              >
                Ссылки: {selected()!.children.length}/{MAX_REFS}{' '}
                {selected()!.children.length >= MAX_REFS ? '(макс!)' : ''}
              </div>
            </div>
          </div>
        )}

        {/* Empty state / hint */}
        {!selected() && (
          <div
            style={{
              ...glassStyle,
              padding: '12px 14px',
              'font-size': '11px',
              color: colors.textMuted,
              'text-align': 'center',
              'line-height': '1.6',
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
            'font-size': '11px',
            color: colors.accent,
            'text-align': 'center',
            'line-height': '1.5',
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
