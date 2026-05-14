/** @jsxImportSource solid-js */
/**
 * ShardingVisualizer - Interactive sharding hierarchy visualization
 *
 * Shows masterchain -> workchains -> shardchains tree with:
 * - Expand/collapse children via click
 * - Shard split/merge demo with CSS transitions
 * - DiagramTooltip on each node
 */

import { createSignal, type JSX } from 'solid-js';
import { DiagramContainer } from '@primitives/DiagramContainer';
import { DiagramTooltip } from '@primitives/Tooltip';
import { colors, glassStyle } from '@primitives/shared';

/* ================================================================== */
/*  Types & Data                                                        */
/* ================================================================== */

interface ShardNode {
  id: string;
  label: string;
  tooltip: string;
  color: string;
  children?: ShardNode[];
}

const TREE: ShardNode = {
  id: 'masterchain',
  label: 'Masterchain',
  tooltip: 'Единственный masterchain (workchain -1). Хранит конфигурацию сети, список валидаторов, состояние всех workchains. Производит блоки каждые ~5 секунд.',
  color: colors.info,
  children: [
    {
      id: 'wc0',
      label: 'Workchain 0 (Basechain)',
      tooltip: 'Основной workchain для смарт-контрактов и пользовательских транзакций. Все TON-кошельки и Jetton-контракты работают здесь.',
      color: colors.success,
      children: [
        {
          id: 'shard-left',
          label: 'Shard 0...7fff',
          tooltip: 'Шардчейн, обрабатывающий аккаунты с адресами в диапазоне 0x0000...0x7fff. При высокой нагрузке может разделиться дальше.',
          color: '#64748b',
        },
        {
          id: 'shard-right',
          label: 'Shard 8000...ffff',
          tooltip: 'Шардчейн, обрабатывающий аккаунты с адресами в диапазоне 0x8000...0xffff. Каждый шард имеет свою группу валидаторов.',
          color: '#64748b',
        },
      ],
    },
    {
      id: 'wc-1',
      label: 'Workchain -1 (Masterchain)',
      tooltip: 'Системные контракты: elector (выборы валидаторов), config (параметры сети), minter (эмиссия TON). Не шардируется.',
      color: colors.secondary,
    },
  ],
};

/* ================================================================== */
/*  Helper styles                                                       */
/* ================================================================== */

function nodeStyle(nodeColor: string, isExpanded: boolean, hasChildren: boolean): JSX.CSSProperties {
  return {
    ...glassStyle,
    padding: '10px 16px',
    'text-align': 'center',
    cursor: hasChildren ? 'pointer' : 'default',
    color: nodeColor,
    'font-family': 'monospace',
    'font-size': '13px',
    'font-weight': '600',
    'border-color': nodeColor + '40',
    background: nodeColor + '15',
    transition: 'all 0.2s ease',
    'user-select': 'none',
    position: 'relative',
    'min-width': '140px',
  };
}

function btnStyle(active: boolean, accentColor: string): JSX.CSSProperties {
  return {
    ...glassStyle,
    padding: '8px 16px',
    cursor: active ? 'pointer' : 'not-allowed',
    color: active ? accentColor : colors.textMuted,
    'font-size': '13px',
    opacity: active ? '1' : '0.5',
    border: `1px solid ${active ? accentColor + '50' : colors.border}`,
    'border-radius': '8px',
    background: active ? accentColor + '10' : 'rgba(255,255,255,0.03)',
  };
}

/* ================================================================== */
/*  Component                                                           */
/* ================================================================== */

export function ShardingVisualizer() {
  const [expanded, setExpanded] = createSignal<Set<string>>(new Set(['masterchain', 'wc0']));
  const [splitDemo, setSplitDemo] = createSignal(false);

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const renderNode = (node: ShardNode, depth: number = 0): JSX.Element => {
    const hasChildren = !!(node.children && node.children.length > 0);
    const isExpanded = () => expanded().has(node.id);
    const showChildren = () => hasChildren && isExpanded();

    // For split demo: if this is shard-left and split is active, show sub-shards
    const isSplitTarget = () => node.id === 'shard-left' && splitDemo();

    return (
      <div style={{ display: 'flex', 'flex-direction': 'column', 'align-items': 'center' }}>
        {/* Node */}
        <DiagramTooltip content={node.tooltip} side="bottom">
          <div
            style={nodeStyle(node.color, isExpanded(), hasChildren)}
            onClick={hasChildren ? () => toggleExpand(node.id) : undefined}
          >
            {hasChildren && (
              <span style={{ 'margin-right': '6px', 'font-size': '10px', opacity: '0.7' }}>
                {isExpanded() ? '▼' : '▶'}
              </span>
            )}
            {node.label}
          </div>
        </DiagramTooltip>

        {/* Connector line */}
        {(showChildren() || isSplitTarget()) && (
          <div style={{
            width: '2px',
            height: '20px',
            background: `linear-gradient(to bottom, ${node.color}40, ${colors.border})`,
          }} />
        )}

        {/* Children */}
        {showChildren() && !isSplitTarget() && (
          <div style={{
            display: 'flex',
            gap: '16px',
            'justify-content': 'center',
            'flex-wrap': 'wrap',
            position: 'relative',
          }}>
            {/* Horizontal connector */}
            {node.children!.length > 1 && (
              <div style={{
                position: 'absolute',
                top: '0',
                left: '25%',
                right: '25%',
                height: '2px',
                background: colors.border,
              }} />
            )}
            {node.children!.map((child) => (
              <div style={{ display: 'flex', 'flex-direction': 'column', 'align-items': 'center' }}>
                {node.children!.length > 1 && (
                  <div style={{ width: '2px', height: '16px', background: colors.border }} />
                )}
                {renderNode(child, depth + 1)}
              </div>
            ))}
          </div>
        )}

        {/* Split demo sub-shards */}
        {isSplitTarget() && (
          <div style={{
            display: 'flex',
            gap: '12px',
            'justify-content': 'center',
            animation: 'fadeIn 0.3s ease',
          }}>
            {[
              { id: 'sub-left', label: 'Shard 0...3fff', tooltip: 'Результат разделения: первая половина диапазона' },
              { id: 'sub-right', label: 'Shard 4000...7fff', tooltip: 'Результат разделения: вторая половина диапазона' },
            ].map((sub) => (
              <div style={{ display: 'flex', 'flex-direction': 'column', 'align-items': 'center' }}>
                <div style={{ width: '2px', height: '16px', background: colors.border }} />
                <DiagramTooltip content={sub.tooltip} side="bottom">
                  <div style={{
                    ...glassStyle,
                    padding: '8px 12px',
                    color: colors.warning,
                    'font-family': 'monospace',
                    'font-size': '11px',
                    'font-weight': '600',
                    'border-color': colors.warning + '40',
                    background: colors.warning + '15',
                    'min-width': '120px',
                    'text-align': 'center',
                  }}>
                    {sub.label}
                  </div>
                </DiagramTooltip>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <DiagramContainer title="Иерархия шардов TON" color="blue">
      {/* Legend */}
      <div style={{ display: 'flex', gap: '16px', 'justify-content': 'center', 'margin-bottom': '16px', 'font-size': '11px', 'flex-wrap': 'wrap' }}>
        {[
          { label: 'Masterchain', color: colors.info },
          { label: 'Workchain', color: colors.success },
          { label: 'Системные контракты', color: colors.secondary },
          { label: 'Шардчейн', color: '#64748b' },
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
        {renderNode(TREE)}
      </div>

      {/* Split/merge demo */}
      <div style={{
        display: 'flex',
        gap: '12px',
        'justify-content': 'center',
        'align-items': 'center',
        'margin-top': '8px',
        'padding-top': '12px',
        'border-top': `1px solid ${colors.border}`,
      }}>
        <span style={{ color: colors.textMuted, 'font-size': '12px' }}>
          Демо шардирования:
        </span>
        <button
          onClick={() => {
            if (!expanded().has('masterchain')) setExpanded((p) => new Set([...p, 'masterchain']));
            if (!expanded().has('wc0')) setExpanded((p) => new Set([...p, 'wc0']));
            setSplitDemo((prev) => !prev);
          }}
          style={btnStyle(true, splitDemo() ? colors.danger : colors.success)}
        >
          {splitDemo() ? 'Объединить шарды' : 'Разделить шард'}
        </button>
      </div>

      {/* Explanation */}
      <div style={{
        ...glassStyle,
        padding: '10px 14px',
        'margin-top': '12px',
        'font-size': '12px',
        color: colors.textMuted,
        'line-height': '1.6',
      }}>
        {splitDemo()
          ? 'Когда нагрузка на шард растет, он автоматически разделяется на два дочерних шарда по диапазону адресов. Каждый новый шард обрабатывает половину аккаунтов.'
          : 'Нажмите на узлы для раскрытия дерева. Masterchain координирует workchains, каждый workchain делится на шардчейны по диапазону адресов аккаунтов.'
        }
      </div>
    </DiagramContainer>
  );
}
