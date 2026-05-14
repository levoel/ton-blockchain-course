/** @jsxImportSource solid-js */
/**
 * TonConnectReactSDKDiagram - SDK structure tree
 */

import { DiagramContainer } from '@primitives/DiagramContainer';

const items = [
  { text: '@tonconnect/ui-react', bold: true },
  { text: 'TonConnectUIProvider', comment: 'контекст-провайдер', indent: 1 },
  { text: 'TonConnectButton', comment: 'кнопка подключения', indent: 1 },
  { text: 'useTonConnectUI()', comment: 'управление SDK', indent: 1 },
  { text: 'useTonWallet()', comment: 'состояние кошелька', indent: 1 },
  { text: 'useTonAddress()', comment: 'адрес кошелька', indent: 1 },
  { text: 'useIsConnectionRestored()', comment: 'восстановление сессии', indent: 1, last: true },
];

export function TonConnectReactSDKDiagram() {
  return (
    <DiagramContainer title="@tonconnect/ui-react" color="blue">
      <div style={{
        'font-family': 'monospace',
        'font-size': '12px',
        'line-height': '1.8',
        padding: '12px 16px',
        background: 'rgba(255,255,255,0.03)',
        'border-radius': '8px',
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        {items.map((item) => (
          <div style={{
            'padding-left': `${(item.indent || 0) * 16}px`,
            display: 'flex',
            gap: '12px',
          }}>
            <span style={{
              color: item.bold ? 'rgba(96, 165, 250, 0.9)' : 'rgba(255,255,255,0.7)',
              'font-weight': item.bold ? '600' : '400',
            }}>
              {item.indent ? (item.last ? '└── ' : '├── ') : ''}
              {item.text}
            </span>
            {item.comment && (
              <span style={{ color: 'rgba(255,255,255,0.35)', 'font-size': '11px' }}>
                // {item.comment}
              </span>
            )}
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}
