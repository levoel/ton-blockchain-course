/** @jsxImportSource solid-js */
/**
 * WebAppAPIDiagram - window.Telegram.WebApp API tree
 */

import { DiagramContainer } from '@primitives/DiagramContainer';

const items = [
  { text: 'window.Telegram.WebApp', bold: true },
  { text: 'initData', comment: 'данные для серверной валидации' },
  { text: 'initDataUnsafe', comment: 'распарсенные данные (user, chat)' },
  { text: 'themeParams', comment: 'цвета текущей темы' },
  { text: 'platform', comment: '"ios", "android", "tdesktop", ...' },
  { text: 'version', comment: 'версия API' },
  { text: 'ready()', comment: 'сигнал готовности' },
  { text: 'close()', comment: 'закрытие Mini App' },
  { text: 'MainButton', comment: 'главная кнопка внизу' },
  { text: 'BackButton', comment: 'кнопка назад сверху' },
  { text: 'CloudStorage', comment: 'облачное хранилище', last: true },
];

export function WebAppAPIDiagram() {
  return (
    <DiagramContainer title="window.Telegram.WebApp" color="emerald">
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
            'padding-left': item.bold ? '0' : '16px',
            display: 'flex',
            gap: '12px',
          }}>
            <span style={{
              color: item.bold ? 'rgba(52, 211, 153, 0.9)' : 'rgba(255,255,255,0.7)',
              'font-weight': item.bold ? '600' : '400',
            }}>
              {!item.bold ? (item.last ? '└── ' : '├── ') : ''}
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
