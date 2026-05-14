/** @jsxImportSource solid-js */
/**
 * StarsMiniAppFlowDiagram - Stars payment flow from Mini App via backend
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { SequenceDiagram } from '@primitives/SequenceDiagram';

const actors = [
  { id: 'app', label: 'Mini App (frontend)' },
  { id: 'backend', label: 'Ваш Backend' },
  { id: 'tg', label: 'Telegram API' },
];

const messages = [
  { id: 'm1', from: 'app', to: 'backend', label: 'POST /create-order' },
  { id: 'm2', from: 'backend', to: 'tg', label: 'sendInvoice' },
  { id: 'm3', from: 'tg', to: 'backend', label: 'invoice_link' },
  { id: 'm4', from: 'backend', to: 'app', label: 'invoice_url' },
  { id: 'm5', from: 'app', to: 'backend', label: 'WebApp.openInvoice() (нативный UI)' },
  { id: 'm6', from: 'app', to: 'backend', label: 'callback(status): "paid" / "cancelled"' },
];

export function StarsMiniAppFlowDiagram() {
  return (
    <DiagramContainer title="Паттерн Stars в Mini App" color="emerald">
      <SequenceDiagram actors={actors} messages={messages} />
    </DiagramContainer>
  );
}
