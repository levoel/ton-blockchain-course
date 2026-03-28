/**
 * Wallet Connection Component
 *
 * TonConnectButton handles the entire bridge handshake flow:
 * 1. Generates QR code with bridge URL and session keypair
 * 2. Wallet scans QR, establishes SSE connection to bridge
 * 3. Encrypted session created via X25519 key exchange
 * 4. Session persists in localStorage for reconnection
 *
 * The useTonWallet hook provides wallet state (address, network, app info)
 * reactively -- re-renders on connect/disconnect events.
 */

import { TonConnectButton, useTonWallet } from '@tonconnect/ui-react'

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
  buttonWrapper: {
    display: 'flex',
    justifyContent: 'center',
    margin: '16px 0',
  },
  walletInfo: {
    marginTop: 16,
    padding: 12,
    background: '#e8f5e9',
    borderRadius: 8,
    fontSize: 13,
    lineHeight: 1.6,
  },
  label: {
    fontWeight: 600,
    color: '#2e7d32',
  },
}

function truncateAddress(address: string): string {
  if (address.length <= 12) return address
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function WalletConnect() {
  const wallet = useTonWallet()

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Подключение кошелька</h2>
      <p style={styles.description}>
        TON Connect позволяет пользователю безопасно подключить кошелек
        к Mini App. Протокол использует мост (bridge) для обмена
        зашифрованными сообщениями между приложением и кошельком.
      </p>

      <div style={styles.buttonWrapper}>
        <TonConnectButton />
      </div>

      {wallet && (
        <div style={styles.walletInfo}>
          <div>
            <span style={styles.label}>Кошелек: </span>
            {wallet.device.appName}
          </div>
          <div>
            <span style={styles.label}>Адрес: </span>
            {truncateAddress(wallet.account.address)}
          </div>
          <div>
            <span style={styles.label}>Сеть: </span>
            {wallet.account.chain === '-239' ? 'mainnet' : 'testnet'}
          </div>
        </div>
      )}
    </section>
  )
}
