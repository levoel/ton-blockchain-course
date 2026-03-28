/**
 * ShardingVisualizer - Interactive sharding hierarchy visualization
 *
 * Shows masterchain -> workchains -> shardchains tree with:
 * - Expand/collapse children via click
 * - Shard split/merge demo with CSS transitions
 * - DiagramTooltip on each node
 */

import { useState } from 'react';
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

function nodeStyle(nodeColor: string, isExpanded: boolean, hasChildren: boolean): React.CSSProperties {
  return {
    ...glassStyle,
    padding: '10px 16px',
    textAlign: 'center' as const,
    cursor: hasChildren ? 'pointer' : 'default',
    color: nodeColor,
    fontFamily: 'monospace',
    fontSize: 13,
    fontWeight: 600,
    borderColor: nodeColor + '40',
    background: nodeColor + '15',
    transition: 'all 0.2s ease',
    userSelect: 'none' as const,
    position: 'relative' as const,
    minWidth: 140,
  };
}

function btnStyle(active: boolean, accentColor: string): React.CSSProperties {
  return {
    ...glassStyle,
    padding: '8px 16px',
    cursor: active ? 'pointer' : 'not-allowed',
    color: active ? accentColor : colors.textMuted,
    fontSize: 13,
    opacity: active ? 1 : 0.5,
    border: `1px solid ${active ? accentColor + '50' : colors.border}`,
    borderRadius: 8,
    background: active ? accentColor + '10' : 'rgba(255,255,255,0.03)',
  };
}

/* ================================================================== */
/*  Component                                                           */
/* ================================================================== */

export function ShardingVisualizer() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['masterchain', 'wc0']));
  const [splitDemo, setSplitDemo] = useState(false);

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

  const renderNode = (node: ShardNode, depth: number = 0): React.ReactNode => {
    const hasChildren = !!(node.children && node.children.length > 0);
    const isExpanded = expanded.has(node.id);
    const showChildren = hasChildren && isExpanded;

    // For split demo: if this is shard-left and split is active, show sub-shards
    const isSplitTarget = node.id === 'shard-left' && splitDemo;

    return (
      <div key={node.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Node */}
        <DiagramTooltip content={node.tooltip} side="bottom">
          <div
            style={nodeStyle(node.color, isExpanded, hasChildren)}
            onClick={hasChildren ? () => toggleExpand(node.id) : undefined}
          >
            {hasChildren && (
              <span style={{ marginRight: 6, fontSize: 10, opacity: 0.7 }}>
                {isExpanded ? '\u25BC' : '\u25B6'}
              </span>
            )}
            {node.label}
          </div>
        </DiagramTooltip>

        {/* Connector line */}
        {(showChildren || isSplitTarget) && (
          <div style={{
            width: 2,
            height: 20,
            background: `linear-gradient(to bottom, ${node.color}40, ${colors.border})`,
          }} />
        )}

        {/* Children */}
        {showChildren && !isSplitTarget && (
          <div style={{
            display: 'flex',
            gap: 16,
            justifyContent: 'center',
            flexWrap: 'wrap',
            position: 'relative',
          }}>
            {/* Horizontal connector */}
            {node.children!.length > 1 && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: '25%',
                right: '25%',
                height: 2,
                background: colors.border,
              }} />
            )}
            {node.children!.map((child) => (
              <div key={child.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {node.children!.length > 1 && (
                  <div style={{ width: 2, height: 16, background: colors.border }} />
                )}
                {renderNode(child, depth + 1)}
              </div>
            ))}
          </div>
        )}

        {/* Split demo sub-shards */}
        {isSplitTarget && (
          <div style={{
            display: 'flex',
            gap: 12,
            justifyContent: 'center',
            animation: 'fadeIn 0.3s ease',
          }}>
            {[
              { id: 'sub-left', label: 'Shard 0...3fff', tooltip: 'Результат разделения: первая половина диапазона' },
              { id: 'sub-right', label: 'Shard 4000...7fff', tooltip: 'Результат разделения: вторая половина диапазона' },
            ].map((sub) => (
              <div key={sub.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: 2, height: 16, background: colors.border }} />
                <DiagramTooltip content={sub.tooltip} side="bottom">
                  <div style={{
                    ...glassStyle,
                    padding: '8px 12px',
                    color: colors.warning,
                    fontFamily: 'monospace',
                    fontSize: 11,
                    fontWeight: 600,
                    borderColor: colors.warning + '40',
                    background: colors.warning + '15',
                    minWidth: 120,
                    textAlign: 'center',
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
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 16, fontSize: 11, flexWrap: 'wrap' }}>
        {[
          { label: 'Masterchain', color: colors.info },
          { label: 'Workchain', color: colors.success },
          { label: 'Системные контракты', color: colors.secondary },
          { label: 'Шардчейн', color: '#64748b' },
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
        {renderNode(TREE)}
      </div>

      {/* Split/merge demo */}
      <div style={{
        display: 'flex',
        gap: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
        paddingTop: 12,
        borderTop: `1px solid ${colors.border}`,
      }}>
        <span style={{ color: colors.textMuted, fontSize: 12 }}>
          Демо шардирования:
        </span>
        <button
          onClick={() => {
            if (!expanded.has('masterchain')) setExpanded((p) => new Set([...p, 'masterchain']));
            if (!expanded.has('wc0')) setExpanded((p) => new Set([...p, 'wc0']));
            setSplitDemo((prev) => !prev);
          }}
          style={btnStyle(true, splitDemo ? colors.danger : colors.success)}
        >
          {splitDemo ? 'Объединить шарды' : 'Разделить шард'}
        </button>
      </div>

      {/* Explanation */}
      <div style={{
        ...glassStyle,
        padding: '10px 14px',
        marginTop: 12,
        fontSize: 12,
        color: colors.textMuted,
        lineHeight: 1.6,
      }}>
        {splitDemo
          ? 'Когда нагрузка на шард растет, он автоматически разделяется на два дочерних шарда по диапазону адресов. Каждый новый шард обрабатывает половину аккаунтов.'
          : 'Нажмите на узлы для раскрытия дерева. Masterchain координирует workchains, каждый workchain делится на шардчейны по диапазону адресов аккаунтов.'
        }
      </div>
    </DiagramContainer>
  );
}
