/** @jsxImportSource solid-js */
/**
 * TONAddressExplorer - Interactive TON address decoder widget
 *
 * Allows users to paste a TON address (bounceable, non-bounceable, or raw)
 * and see decoded fields: flag byte, workchain, hash, CRC16 validity,
 * testnet indicator, and format conversions.
 *
 * Uses @ton/core Address class exclusively for parsing/encoding.
 * Wrapped in DiagramContainer for visual consistency with course diagrams.
 */

import { createSignal } from 'solid-js';
import { DiagramContainer } from '@primitives/DiagramContainer';
import { DataBox } from '@primitives/DataBox';
import { colors, glassStyle } from '@primitives/shared';
import { Address } from '@ton/core';

/** Well-known example: TON Foundation address (bounceable mainnet) */
const EXAMPLE_ADDRESS = 'EQCD39VS5jcptHL8vMjEXrzGaRcCVYto7HUn4bpAOg8xqB2N';

interface DecodedAddress {
  valid: true;
  workchain: number;
  hash: string;
  isBounceable: boolean;
  isTestOnly: boolean;
  flagByte: string;
  flagMeaning: string;
  raw: string;
  bounceable: string;
  nonBounceable: string;
}

interface InvalidAddress {
  valid: false;
  error: string;
}

type DecodeResult = DecodedAddress | InvalidAddress;

/**
 * Determine the flag byte value from bounceable/testOnly flags.
 * Flag byte structure: 0x11 bounceable mainnet, 0x51 non-bounceable mainnet,
 * 0x91 bounceable testnet, 0xD1 non-bounceable testnet.
 */
function getFlagInfo(isBounceable: boolean, isTestOnly: boolean): { byte: string; meaning: string } {
  if (isBounceable && !isTestOnly) return { byte: '0x11', meaning: 'bounceable, mainnet' };
  if (!isBounceable && !isTestOnly) return { byte: '0x51', meaning: 'non-bounceable, mainnet' };
  if (isBounceable && isTestOnly) return { byte: '0x91', meaning: 'bounceable, testnet' };
  return { byte: '0xD1', meaning: 'non-bounceable, testnet' };
}

function decodeAddress(input: string): DecodeResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, error: '' };
  }

  try {
    // Try friendly format first to get bounceable/testOnly flags
    const isFriendly = Address.isFriendly(trimmed);

    let addr: Address;
    let isBounceable = true;
    let isTestOnly = false;

    if (isFriendly) {
      const parsed = Address.parseFriendly(trimmed);
      addr = parsed.address;
      isBounceable = parsed.isBounceable;
      isTestOnly = parsed.isTestOnly;
    } else {
      addr = Address.parse(trimmed);
    }

    const flagInfo = getFlagInfo(isBounceable, isTestOnly);

    return {
      valid: true,
      workchain: addr.workChain,
      hash: addr.hash.toString('hex'),
      isBounceable,
      isTestOnly,
      flagByte: flagInfo.byte,
      flagMeaning: flagInfo.meaning,
      raw: addr.toRawString(),
      bounceable: addr.toString({ bounceable: true }),
      nonBounceable: addr.toString({ bounceable: false }),
    };
  } catch {
    return { valid: false, error: 'Неверный формат адреса' };
  }
}

function CopyButton(props: { text: string }) {
  const [copied, setCopied] = createSignal(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(props.text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <button
      onClick={handleCopy}
      style={{
        ...glassStyle,
        padding: '2px 8px',
        'font-size': '10px',
        cursor: 'pointer',
        color: copied() ? colors.success : colors.textMuted,
        border: `1px solid ${copied() ? colors.success + '40' : colors.border}`,
        transition: 'all 200ms ease',
        'margin-left': '6px',
        'white-space': 'nowrap',
      }}
    >
      {copied() ? 'Скопировано' : 'Копировать'}
    </button>
  );
}

function AddressField(props: { label: string; value: string }) {
  return (
    <div
      style={{
        ...glassStyle,
        padding: '8px 12px',
        border: `1px solid ${colors.border}`,
        display: 'flex',
        'align-items': 'center',
        gap: '8px',
      }}
    >
      <div style={{ 'font-size': '10px', color: colors.textMuted, 'min-width': '110px', 'flex-shrink': '0' }}>
        {props.label}
      </div>
      <div
        style={{
          'font-size': '11px',
          'font-family': 'monospace',
          color: colors.text,
          overflow: 'hidden',
          'text-overflow': 'ellipsis',
          'white-space': 'nowrap',
          flex: '1',
        }}
      >
        {props.value}
      </div>
      <CopyButton text={props.value} />
    </div>
  );
}

export function TONAddressExplorer() {
  const [input, setInput] = createSignal('');

  const result = () => decodeAddress(input());

  const handleExample = () => {
    setInput(EXAMPLE_ADDRESS);
  };

  return (
    <DiagramContainer title="TON Address Explorer" color="purple">
      <div style={{ display: 'flex', 'flex-direction': 'column', gap: '14px' }}>
        {/* Input field */}
        <div style={{ display: 'flex', gap: '8px', 'align-items': 'center' }}>
          <input
            type="text"
            value={input()}
            onInput={(e) => setInput(e.currentTarget.value)}
            placeholder="EQA... / UQA... / 0:ca6e..."
            style={{
              ...glassStyle,
              flex: '1',
              padding: '10px 14px',
              'font-size': '13px',
              'font-family': 'monospace',
              color: colors.text,
              border: `1px solid ${
                !result().valid && (result() as InvalidAddress).error ? colors.danger + '60' : colors.border
              }`,
              outline: 'none',
              background: 'rgba(255, 255, 255, 0.03)',
              transition: 'border-color 200ms ease',
            }}
          />
          <button
            onClick={handleExample}
            style={{
              ...glassStyle,
              padding: '10px 14px',
              'font-size': '12px',
              cursor: 'pointer',
              color: colors.textMuted,
              border: `1px solid ${colors.border}`,
              'white-space': 'nowrap',
              transition: 'all 200ms ease',
            }}
          >
            Попробовать пример
          </button>
        </div>

        {/* Error state */}
        {!result().valid && (result() as InvalidAddress).error && (
          <div
            style={{
              ...glassStyle,
              padding: '10px 14px',
              'font-size': '12px',
              color: colors.danger,
              border: `1px solid ${colors.danger}30`,
              'text-align': 'center',
            }}
          >
            {(result() as InvalidAddress).error}
          </div>
        )}

        {/* Decoded fields */}
        {result().valid && (
          <>
            {/* Flag and format info */}
            <div style={{ display: 'flex', gap: '8px', 'flex-wrap': 'wrap' }}>
              <DataBox
                label="Формат"
                value={
                  (result() as DecodedAddress).isBounceable
                    ? 'User-friendly (bounceable)'
                    : 'User-friendly (non-bounceable)'
                }
              />
              <DataBox
                label="Workchain"
                value={`${(result() as DecodedAddress).workchain} (${(result() as DecodedAddress).workchain === 0 ? 'basechain' : 'masterchain'})`}
              />
              <DataBox
                label="Флаг"
                value={`${(result() as DecodedAddress).flagByte} -- ${(result() as DecodedAddress).flagMeaning}`}
                variant="highlight"
              />
            </div>

            <div style={{ display: 'flex', gap: '8px', 'flex-wrap': 'wrap' }}>
              <DataBox
                label="Тестовая сеть"
                value={(result() as DecodedAddress).isTestOnly ? 'Да' : 'Нет'}
                variant={(result() as DecodedAddress).isTestOnly ? 'highlight' : 'default'}
              />
              <DataBox label="CRC16" value="Валиден" />
            </div>

            {/* Account hash */}
            <AddressField label="Hash аккаунта" value={(result() as DecodedAddress).hash} />

            {/* Format conversions */}
            <div
              style={{
                'font-size': '11px',
                color: colors.textMuted,
                'text-transform': 'uppercase',
                'letter-spacing': '0.05em',
                'font-weight': '600',
                'margin-top': '4px',
              }}
            >
              Конвертация форматов
            </div>

            <div style={{ display: 'flex', 'flex-direction': 'column', gap: '6px' }}>
              <AddressField label="Bounceable" value={(result() as DecodedAddress).bounceable} />
              <AddressField label="Non-bounceable" value={(result() as DecodedAddress).nonBounceable} />
              <AddressField label="Raw" value={(result() as DecodedAddress).raw} />
            </div>
          </>
        )}

        {/* Empty state hint */}
        {!result().valid && !(result() as InvalidAddress).error && (
          <div
            style={{
              ...glassStyle,
              padding: '14px',
              'font-size': '12px',
              color: colors.textMuted,
              'text-align': 'center',
              'line-height': '1.6',
              border: `1px solid ${colors.border}`,
            }}
          >
            Вставьте адрес TON в любом формате: bounceable (EQ...), non-bounceable (UQ...) или raw
            (0:hex...). Виджет декодирует флаг, workchain, hash и проверит CRC16.
          </div>
        )}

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
          User-friendly адрес TON -- это 36 байт (флаг + workchain + 32-byte hash + CRC16),
          закодированных в base64url (48 символов). Bounceable и non-bounceable -- один и тот же
          аккаунт, но разный флаг.
        </div>
      </div>
    </DiagramContainer>
  );
}
