/** @jsxImportSource solid-js */
/**
 * StarsPaymentFlowDiagram - Telegram Stars payment sequence
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { SequenceDiagram } from '@primitives/SequenceDiagram';

const actors = [
  { id: 'bot', label: 'Бот' },
  { id: 'tg', label: 'Telegram' },
  { id: 'user', label: 'Пользователь' },
];

const messages = [
  { id: 'm1', from: 'bot', to: 'tg', label: 'sendInvoice (currency="XTR")' },
  { id: 'm2', from: 'tg', to: 'user', label: 'Показать инвойс' },
  { id: 'm3', from: 'user', to: 'tg', label: 'Нажать "Оплатить"' },
  { id: 'm4', from: 'tg', to: 'bot', label: 'pre_checkout_query' },
  { id: 'm5', from: 'bot', to: 'tg', label: 'answerPreCheckoutQuery (ok=true)' },
  { id: 'm6', from: 'tg', to: 'user', label: 'Обработать платёж' },
  { id: 'm7', from: 'tg', to: 'bot', label: 'successful_payment (charge_id)' },
  { id: 'm8', from: 'bot', to: 'user', label: 'Доставить товар' },
];

export function StarsPaymentFlowDiagram() {
  return (
    <DiagramContainer title="Поток оплаты через Stars" color="amber">
      <SequenceDiagram actors={actors} messages={messages} />
    </DiagramContainer>
  );
}
