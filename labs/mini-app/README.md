# Telegram Mini App Lab

Лабораторная работа для изучения структуры кода Telegram Mini App с интеграцией TON Connect и паттернами оплаты через Stars.

## Описание

Этот проект -- локальная среда разработки для изучения архитектуры Mini App. Приложение запускается в обычном браузере через Docker, что позволяет изучить код без регистрации бота в BotFather и настройки HTTPS-домена.

**Что можно изучить:**
- Интеграция TON Connect для подключения кошелька
- Паттерн оплаты через Telegram Stars (Bot API)
- Структура React-приложения для Mini App

## Требования

- [Docker](https://docs.docker.com/get-docker/) и Docker Compose

## Быстрый старт

```bash
docker compose up --build
```

Откройте [http://localhost:5173](http://localhost:5173) в браузере.

## Структура проекта

```
mini-app/
  Dockerfile                          # Node.js 20 Alpine с Vite dev server
  docker-compose.yml                  # Конфигурация Docker Compose
  package.json                        # Зависимости проекта
  vite.config.ts                      # Конфигурация Vite (host 0.0.0.0)
  tsconfig.json                       # TypeScript конфигурация
  index.html                          # Точка входа Vite
  public/
    tonconnect-manifest.json          # Манифест TON Connect (только для локальной разработки)
  src/
    main.tsx                          # Точка входа React
    App.tsx                           # Главный компонент с TonConnectUIProvider
    components/
      WalletConnect.tsx               # Подключение кошелька через TON Connect
      StarsPurchase.tsx               # Демо оплаты через Stars (концептуальное)
```

## Что изучается

### TON Connect

Компонент `WalletConnect.tsx` демонстрирует:
- Подключение кошелька через `TonConnectButton`
- Получение данных кошелька через `useTonWallet`
- Отображение адреса, сети и имени кошелька

TON Connect работает полноценно в браузере -- можно подключить реальный кошелек (Tonkeeper, MyTonWallet и др.) через QR-код.

### Stars (Telegram Stars)

Компонент `StarsPurchase.tsx` демонстрирует:
- UI-паттерн для покупки за Stars
- Структуру вызова Bot API (`sendInvoice` с валютой `XTR`)
- Обработку `pre_checkout_query` и `successful_payment`

Оплата через Stars -- концептуальная демонстрация. Реальная оплата требует запуска внутри Telegram.

## Ограничения

- **Не запускается в Telegram** -- приложение работает в обычном браузере
- **Stars -- только демо** -- оплата требует Telegram-среды и зарегистрированного бота
- **Нет Telegram SDK** -- функции `@telegram-apps/sdk-react` (тема, haptic feedback, нативные кнопки) недоступны без среды Telegram
- **Манифест TON Connect** -- `tonconnect-manifest.json` настроен для `localhost`; в продакшене нужен реальный домен

## Дальнейшие шаги

Для превращения этого проекта в полноценный Mini App:

1. **Регистрация бота** -- создать бота через [@BotFather](https://t.me/BotFather) и получить токен
2. **Настройка Web App** -- указать URL приложения через BotFather (`/newapp` или `/setmenubutton`)
3. **HTTPS-домен** -- развернуть приложение на домене с SSL-сертификатом
4. **Telegram SDK** -- добавить инициализацию `@telegram-apps/sdk-react` для доступа к Telegram API
5. **Бэкенд** -- реализовать серверную часть для обработки платежей Stars через Bot API
6. **Обновить манифест** -- заменить `localhost` на реальный домен в `tonconnect-manifest.json`
