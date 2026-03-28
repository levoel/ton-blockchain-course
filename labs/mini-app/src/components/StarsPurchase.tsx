/**
 * Stars Purchase Demo Component
 *
 * Stars payments work via Bot API:
 * 1. Mini App calls bot backend with purchase intent
 * 2. Bot calls sendInvoice with "XTR" currency (Stars)
 * 3. Telegram shows native payment dialog to user
 * 4. Bot receives pre_checkout_query -> confirms -> successful_payment
 *
 * This component shows the UI pattern and API structure.
 * Actual payment requires running inside Telegram with a registered bot.
 */

const styles: Record<string, React.CSSProperties> = {
  section: {
    marginBottom: 24,
    padding: 16,
    border: '1px solid #e0e0e0',
    borderRadius: 12,
    background: '#fafafa',
  },
  heading: {
    fontSize: 18,
    fontWeight: 600,
    margin: '0 0 8px',
  },
  description: {
    fontSize: 13,
    color: '#666',
    margin: '0 0 16px',
    lineHeight: 1.5,
  },
  productCard: {
    border: '1px solid #ddd',
    borderRadius: 8,
    padding: 16,
    background: '#fff',
    marginBottom: 16,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: 600,
    margin: '0 0 4px',
  },
  productDesc: {
    fontSize: 13,
    color: '#888',
    margin: '0 0 12px',
  },
  price: {
    fontSize: 20,
    fontWeight: 700,
    color: '#f5a623',
    margin: '0 0 12px',
  },
  button: {
    width: '100%',
    padding: '12px 16px',
    background: '#ccc',
    color: '#666',
    border: 'none',
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    cursor: 'not-allowed',
  },
  tooltip: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center' as const,
    marginTop: 8,
  },
  codeBlock: {
    background: '#1e1e2e',
    color: '#cdd6f4',
    borderRadius: 8,
    padding: 16,
    fontSize: 12,
    lineHeight: 1.6,
    overflowX: 'auto' as const,
    whiteSpace: 'pre' as const,
    fontFamily: '"Fira Code", "JetBrains Mono", monospace',
  },
  codeLabel: {
    fontSize: 12,
    fontWeight: 600,
    color: '#888',
    margin: '0 0 8px',
  },
}

const botApiExample = `// Bot API: создание инвойса для оплаты Stars
await bot.sendInvoice(chatId, {
  title: "Премиум доступ",
  description: "Доступ к дополнительным материалам",
  payload: "premium_access_user_123",
  currency: "XTR",  // Stars
  prices: [{ label: "Премиум", amount: 100 }],
});

// Обработка pre_checkout_query
bot.on("pre_checkout_query", (query) => {
  bot.answerPreCheckoutQuery(query.id, true);
});

// Подтверждение оплаты
bot.on("successful_payment", (msg) => {
  const payment = msg.successful_payment;
  // payment.telegram_payment_charge_id
  // payment.total_amount (в Stars)
});`

export function StarsPurchase() {
  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Оплата через Stars</h2>
      <p style={styles.description}>
        Telegram Stars -- внутренняя валюта для покупок в Mini Apps и ботах.
        Оплата проходит через Bot API с использованием нативного платежного
        диалога Telegram. Ниже показан паттерн интерфейса и структура API.
      </p>

      <div style={styles.productCard}>
        <h3 style={styles.productTitle}>Премиум доступ</h3>
        <p style={styles.productDesc}>
          Доступ к дополнительным материалам курса
        </p>
        <div style={styles.price}>100 Stars</div>
        <button style={styles.button} disabled title="Требует запуска внутри Telegram">
          Купить за Stars
        </button>
        <p style={styles.tooltip}>
          Требует запуска внутри Telegram с зарегистрированным ботом
        </p>
      </div>

      <p style={styles.codeLabel}>Пример вызова Bot API:</p>
      <pre style={styles.codeBlock}>{botApiExample}</pre>
    </section>
  )
}
