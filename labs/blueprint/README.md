# Blueprint: Разработка смарт-контрактов TON

Лабораторная среда для компиляции, тестирования и деплоя смарт-контрактов TON с использованием [Blueprint](https://github.com/ton-org/blueprint) и Docker.

## Требования

- **Docker** и **Docker Compose** (v2+)
- **Node.js 20+** (если запускаете без Docker)

## Быстрый старт

### С Docker (рекомендуется)

```bash
# Запустите контейнер
docker compose up -d

# Подключитесь к контейнеру
docker compose exec blueprint sh

# Внутри контейнера: установите зависимости
npm install

# Соберите контракты
npm run build

# Запустите тесты
npm test
```

### Без Docker

```bash
npm install
npm run build
npm test
```

## Структура проекта

```
blueprint/
├── contracts/
│   ├── counter.tact        # Counter на Tact (рекомендуемый язык)
│   └── counter.tolk        # Counter на Tolk (современная альтернатива FunC)
├── tests/
│   └── Counter.spec.ts     # Тесты с использованием Sandbox
├── scripts/
│   └── deploy.ts           # Скрипт деплоя в тестнет
├── docker-compose.yml      # Docker-конфигурация
├── package.json             # Зависимости и скрипты
└── README.md               # Этот файл
```

## Сборка контрактов

Blueprint компилирует Tact и Tolk контракты в TVM байт-код:

```bash
# Компиляция всех контрактов
npm run build

# Blueprint создаёт:
# - build/Counter.compiled.json  (скомпилированный байт-код)
# - wrappers/Counter.ts          (TypeScript обёртка для взаимодействия)
```

## Тестирование

Тесты используют `@ton/sandbox` -- локальный эмулятор TVM:

```bash
# Запуск всех тестов
npm test

# Запуск конкретного теста
npx jest Counter
```

Sandbox создаёт изолированный блокчейн в памяти, позволяя:
- Деплоить контракты без комиссий
- Отправлять сообщения и проверять результаты
- Отслеживать потребление газа
- Тестировать многоконтрактные сценарии

## Деплой в тестнет

Для деплоя в тестнет:

1. Получите тестовые TON у [@testgiver_ton_bot](https://t.me/testgiver_ton_bot)
2. Запустите скрипт деплоя:

```bash
npm run deploy:testnet
```

3. Следуйте инструкциям Blueprint (подключение кошелька через QR-код или мнемоник)

## Контракты

### counter.tact

Простой контракт-счётчик на Tact:
- **Состояние:** `counter: Int as uint32`
- **Операции:** `increment`, `decrement`, `SetCounter{value}`
- **Get-метод:** `counter()` -- текущее значение счётчика
- Использует трейт `Deployable` для стандартного деплоя

### counter.tolk

Тот же контракт на Tolk (современный синтаксис для TVM):
- **Состояние:** `counter` (uint32) в data cell
- **Операции:** op=1 (increment), op=2 (decrement), op=3 (set)
- **Get-методы:** `counter()`, `version()`
- Демонстрирует ручное управление Cell

## Решение проблем

### `npm install` зависает

Попробуйте очистить кеш:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Ошибка компиляции Tact

Убедитесь, что используете Node.js 20+:
```bash
node --version  # Должно быть v20.x или выше
```

### Тесты не находят контракт

Убедитесь, что сначала выполнили сборку:
```bash
npm run build   # Компилирует контракты и генерирует обёртки
npm test        # Теперь тесты найдут скомпилированные контракты
```

### Docker-контейнер не запускается

```bash
docker compose down
docker compose up -d --build
```
