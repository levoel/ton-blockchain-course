/** @jsxImportSource solid-js */
/**
 * JettonTransferChainDiagram - 3-message Jetton transfer sequence
 */

import { DiagramContainer } from '@primitives/DiagramContainer';
import { SequenceDiagram } from '@primitives/SequenceDiagram';

const actors = [
  { id: 'alice', label: 'Отправитель (Alice)' },
  { id: 'jw_alice', label: 'Jetton Wallet (Alice)' },
  { id: 'jw_bob', label: 'Jetton Wallet (Bob)' },
  { id: 'bob', label: 'Получатель (Bob)' },
];

const messages = [
  { id: 'm1', from: 'alice', to: 'jw_alice', label: '1. transfer (op: 0xf8a7ea5)' },
  { id: 'm2', from: 'jw_alice', to: 'jw_bob', label: '2. internal_transfer (op: 0x178d4519)' },
  { id: 'm3', from: 'jw_bob', to: 'bob', label: '3. transfer_notification (op: 0x7362d09c)' },
];

export function JettonTransferChainDiagram() {
  return (
    <DiagramContainer title="Jetton Transfer: 3-message chain" color="blue">
      <SequenceDiagram actors={actors} messages={messages} />
    </DiagramContainer>
  );
}
