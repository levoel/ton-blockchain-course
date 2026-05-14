/** @jsxImportSource solid-js */
/**
 * MiniAppLifecycleDiagram - Telegram WebApp lifecycle visualization
 *
 * Shows 8-step lifecycle of a Telegram Mini App from button tap to close:
 * 2 actors: Telegram (messenger) and Mini App (WebApp in WebView).
 * Each step shows a phase of the lifecycle with key methods/properties.
 *
 * All text in Russian with English technical terms preserved.
 * Follows MessageRoutingDiagram.tsx pattern exactly.
 */

import { createSignal, type JSX } from 'solid-js';
import { DiagramContainer } from '@primitives/DiagramContainer';
import { DiagramTooltip } from '@primitives/Tooltip';
import { Arrow } from '@primitives/Arrow';
import { DataBox } from '@primitives/DataBox';
import { colors, glassStyle } from '@primitives/shared';

interface Step {
  id: number;
  label: string;
  description: string;
  from: number;
  to: number;
  phase: string;
  keyApi: string;
}

const ACTORS = [
  {
    name: 'Telegram',
    subtitle: 'Мессенджер',
    role: 'Telegram-клиент. Управляет WebView, загружает URL, внедряет SDK-скрипт, контролирует жизненный цикл Mini App.',
  },
  {
    name: 'Mini App',
    subtitle: 'WebApp в WebView',
    role: 'Веб-приложение внутри WebView. Получает initData, тему, вызывает WebApp API для UI-элементов и событий.',
  },
];

const STEPS: Step[] = [
  {
    id: 1,
    label: 'Нажатие кнопки',
    description:
      'Пользователь нажимает inline-кнопку бота или кнопку меню в чате. Telegram определяет URL для загрузки.',
    from: 0,
    to: -1,
    phase: 'Инициация',
    keyApi: 'web_app_data / MenuButton',
  },
  {
    id: 2,
    label: 'Загрузка URL',
    description:
      'Telegram открывает WebView и загружает URL приложения. В URL добавляются параметры: tgWebAppData, tgWebAppThemeParams.',
    from: 0,
    to: 1,
    phase: 'Загрузка',
    keyApi: 'WebView.loadUrl()',
  },
  {
    id: 3,
    label: 'telegram-web-app.js',
    description:
      'Telegram внедряет скрипт telegram-web-app.js в WebView. Скрипт создаёт объект window.Telegram.WebApp с API.',
    from: 0,
    to: 1,
    phase: 'Инъекция SDK',
    keyApi: '<script src="telegram-web-app.js">',
  },
  {
    id: 4,
    label: 'WebApp объект',
    description:
      'Объект window.Telegram.WebApp доступен. Содержит initData (для валидации на сервере), initDataUnsafe.user, themeParams, platform, version.',
    from: 1,
    to: -1,
    phase: 'Инициализация',
    keyApi: 'window.Telegram.WebApp',
  },
  {
    id: 5,
    label: 'ready()',
    description:
      'Приложение вызывает WebApp.ready(). Telegram скрывает загрузочный placeholder и показывает Mini App пользователю.',
    from: 1,
    to: 0,
    phase: 'Готовность',
    keyApi: 'WebApp.ready()',
  },
  {
    id: 6,
    label: 'Настройка UI',
    description:
      'Приложение читает themeParams, устанавливает CSS-переменные (--tg-theme-bg-color и др.), настраивает MainButton, BackButton, обработчики событий.',
    from: 1,
    to: -1,
    phase: 'Конфигурация',
    keyApi: 'MainButton / BackButton / themeParams',
  },
  {
    id: 7,
    label: 'Взаимодействие',
    description:
      'Пользователь взаимодействует с Mini App. Срабатывают события: mainButtonClicked, backButtonClicked, viewportChanged, themeChanged.',
    from: 1,
    to: -1,
    phase: 'Активная фаза',
    keyApi: 'WebApp.onEvent()',
  },
  {
    id: 8,
    label: 'close()',
    description:
      'Приложение вызывает WebApp.close(). Telegram закрывает WebView, сессия завершается. Данные можно отправить через sendData() до закрытия.',
    from: 1,
    to: 0,
    phase: 'Завершение',
    keyApi: 'WebApp.close() / sendData()',
  },
];

export function MiniAppLifecycleDiagram() {
  const [step, setStep] = createSignal(0);

  const current = () => STEPS[step()];

  const actorStyle = (index: number): JSX.CSSProperties => {
    const isFrom = current().from === index;
    const isTo = current().to === index;
    const isActive = isFrom || isTo;

    return {
      ...glassStyle,
      padding: '16px 20px',
      'text-align': 'center',
      'min-width': '140px',
      flex: '1 1 0',
      border: `1px solid ${isActive ? colors.success + '80' : colors.border}`,
      background: isActive ? `${colors.success}15` : 'rgba(255, 255, 255, 0.03)',
      transition: 'all 300ms ease',
    };
  };

  const getArrowOpacity = (arrowIndex: number): number => {
    if (arrowIndex === step()) return 1;
    if (arrowIndex < step()) return 0.3;
    return 0.1;
  };

  const getFromLabel = (from: number): string => {
    if (from === -1) return 'Пользователь';
    return ACTORS[from]?.name ?? '';
  };

  const getToLabel = (to: number): string => {
    if (to === -1) return '(внутренний)';
    return ACTORS[to]?.name ?? '';
  };

  return (
    <DiagramContainer title="Telegram Mini App: жизненный цикл" color="teal">
      <div style={{ display: 'flex', 'flex-direction': 'column', gap: '16px' }}>
        {/* Actor nodes */}
        <div style={{ display: 'flex', gap: '12px', 'flex-wrap': 'wrap', 'justify-content': 'center' }}>
          {ACTORS.map((actor, i) => (
            <DiagramTooltip content={actor.role}>
              <div style={actorStyle(i)}>
                <div style={{ 'font-size': '13px', 'font-weight': '600', color: colors.text }}>
                  {actor.name}
                </div>
                <div style={{ 'font-size': '10px', color: colors.textMuted, 'margin-top': '4px' }}>
                  {actor.subtitle}
                </div>
              </div>
            </DiagramTooltip>
          ))}
        </div>

        {/* Lifecycle step arrows */}
        <div style={{ display: 'flex', 'flex-direction': 'column', gap: '8px' }}>
          {STEPS.map((s, i) => (
            <div
              style={{
                ...glassStyle,
                padding: '10px 14px',
                display: 'flex',
                'align-items': 'center',
                gap: '10px',
                opacity: getArrowOpacity(i),
                border: `1px solid ${i === step() ? colors.success + '60' : colors.border}`,
                background: i === step() ? `${colors.success}10` : 'rgba(255, 255, 255, 0.02)',
                transition: 'all 300ms ease',
              }}
            >
              <div
                style={{
                  'font-size': '11px',
                  'font-weight': '700',
                  color: i === step() ? colors.success : colors.textMuted,
                  'min-width': '20px',
                }}
              >
                {s.id}
              </div>
              <div
                style={{
                  'font-size': '11px',
                  color: colors.textMuted,
                  'min-width': '80px',
                }}
              >
                {getFromLabel(s.from)}
              </div>
              <Arrow
                direction="right"
                style={{ opacity: i === step() ? 1 : 0.4 }}
                color={i === step() ? colors.success : undefined}
              />
              <div
                style={{
                  'font-size': '11px',
                  color: colors.textMuted,
                  'min-width': '80px',
                }}
              >
                {getToLabel(s.to)}
              </div>
              <div
                style={{
                  'font-size': '11px',
                  'font-family': 'monospace',
                  color: i === step() ? colors.text : colors.textMuted,
                  flex: '1',
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Current step details */}
        <div
          style={{
            ...glassStyle,
            padding: '14px',
            border: `1px solid ${colors.success}30`,
          }}
        >
          <div
            style={{
              'font-size': '11px',
              color: colors.success,
              'margin-bottom': '8px',
              'text-transform': 'uppercase',
              'letter-spacing': '0.05em',
              'font-weight': '600',
            }}
          >
            {current().phase} -- Шаг {step() + 1} / {STEPS.length}
          </div>
          <div style={{ 'font-size': '13px', color: colors.text, 'line-height': '1.6', 'margin-bottom': '12px' }}>
            {current().description}
          </div>

          {/* Step properties */}
          <div style={{ display: 'flex', gap: '8px', 'flex-wrap': 'wrap' }}>
            <DataBox label="Фаза" value={current().phase} />
            <DataBox
              label="API"
              value={current().keyApi}
              variant={current().keyApi.includes('ready') ? 'highlight' : 'default'}
            />
          </div>
        </div>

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
          Mini App -- это обычное веб-приложение в WebView. Telegram контролирует загрузку,
          внедряет SDK и управляет UI-элементами (MainButton, BackButton) через bridge.
        </div>

        {/* Step controls */}
        <div style={{ display: 'flex', 'justify-content': 'center', 'align-items': 'center', gap: '12px' }}>
          <button
            onClick={() => setStep(Math.max(0, step() - 1))}
            disabled={step() === 0}
            style={{
              ...glassStyle,
              padding: '8px 20px',
              cursor: step() === 0 ? 'not-allowed' : 'pointer',
              'font-size': '13px',
              color: step() === 0 ? colors.textMuted : colors.text,
              opacity: step() === 0 ? '0.5' : '1',
              border: `1px solid ${colors.border}`,
            }}
          >
            Назад
          </button>
          <span style={{ 'font-size': '12px', color: colors.textMuted, 'font-family': 'monospace' }}>
            Шаг {step() + 1} / {STEPS.length}
          </span>
          <button
            onClick={() => setStep(Math.min(STEPS.length - 1, step() + 1))}
            disabled={step() === STEPS.length - 1}
            style={{
              ...glassStyle,
              padding: '8px 20px',
              cursor: step() === STEPS.length - 1 ? 'not-allowed' : 'pointer',
              'font-size': '13px',
              color: step() === STEPS.length - 1 ? colors.textMuted : colors.text,
              opacity: step() === STEPS.length - 1 ? '0.5' : '1',
              border: `1px solid ${colors.border}`,
            }}
          >
            Далее
          </button>
        </div>
      </div>
    </DiagramContainer>
  );
}
