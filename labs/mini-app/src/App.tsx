/**
 * TON Mini App Lab - Main Application
 *
 * This lab demonstrates Mini App code structure and TON Connect integration.
 * In production, this would run inside Telegram's WebView with
 * @telegram-apps/sdk-react providing lifecycle hooks, theme adaptation,
 * and native Telegram UI bindings.
 *
 * Here we run it as a standalone Vite app in a browser to explore the
 * architecture without requiring BotFather registration or HTTPS domain.
 */

import { TonConnectUIProvider } from '@tonconnect/ui-react'
import { WalletConnect } from './components/WalletConnect'
import { StarsPurchase } from './components/StarsPurchase'

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: 480,
    margin: '0 auto',
    padding: '24px 16px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#1a1a2e',
  },
  header: {
    textAlign: 'center' as const,
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 700,
    margin: '0 0 8px',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    margin: 0,
  },
  notice: {
    background: '#fff3cd',
    border: '1px solid #ffc107',
    borderRadius: 8,
    padding: '12px 16px',
    fontSize: 13,
    lineHeight: 1.5,
    marginBottom: 24,
  },
}

export function App() {
  return (
    <TonConnectUIProvider manifestUrl="/tonconnect-manifest.json">
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>TON Mini App Lab</h1>
          <p style={styles.subtitle}>
            Локальная среда разработки Telegram Mini App
          </p>
        </header>

        <div style={styles.notice}>
          Это локальная среда разработки. Приложение запущено в обычном браузере,
          а не внутри Telegram. TON Connect работает полноценно, но функции
          Telegram SDK (тема, haptic feedback, нативные кнопки) недоступны
          без среды Telegram.
        </div>

        <WalletConnect />
        <StarsPurchase />
      </div>
    </TonConnectUIProvider>
  )
}
