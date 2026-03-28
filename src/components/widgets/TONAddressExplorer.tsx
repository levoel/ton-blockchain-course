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

import { useState, useCallback } from 'react';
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

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      style={{
        ...glassStyle,
        padding: '2px 8px',
        fontSize: 10,
        cursor: 'pointer',
        color: copied ? colors.success : colors.textMuted,
        border: `1px solid ${copied ? colors.success + '40' : colors.border}`,
        transition: 'all 200ms ease',
        marginLeft: 6,
        whiteSpace: 'nowrap',
      }}
    >
      {copied ? 'Скопировано' : 'Копировать'}
    </button>
  );
}

function AddressField({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        ...glassStyle,
        padding: '8px 12px',
        border: `1px solid ${colors.border}`,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}
    >
      <div style={{ fontSize: 10, color: colors.textMuted, minWidth: 110, flexShrink: 0 }}>
        {label}
      </div>
      <div
        style={{
          fontSize: 11,
          fontFamily: 'monospace',
          color: colors.text,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          flex: 1,
        }}
      >
        {value}
      </div>
      <CopyButton text={value} />
    </div>
  );
}

export function TONAddressExplorer() {
  const [input, setInput] = useState('');

  const result = decodeAddress(input);

  const handleExample = () => {
    setInput(EXAMPLE_ADDRESS);
  };

  return (
    <DiagramContainer title="TON Address Explorer" color="purple">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Input field */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="EQA... / UQA... / 0:ca6e..."
            style={{
              ...glassStyle,
              flex: 1,
              padding: '10px 14px',
              fontSize: 13,
              fontFamily: 'monospace',
              color: colors.text,
              border: `1px solid ${
                !result.valid && result.error ? colors.danger + '60' : colors.border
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
              fontSize: 12,
              cursor: 'pointer',
              color: colors.textMuted,
              border: `1px solid ${colors.border}`,
              whiteSpace: 'nowrap',
              transition: 'all 200ms ease',
            }}
          >
            Попробовать пример
          </button>
        </div>

        {/* Error state */}
        {!result.valid && result.error && (
          <div
            style={{
              ...glassStyle,
              padding: '10px 14px',
              fontSize: 12,
              color: colors.danger,
              border: `1px solid ${colors.danger}30`,
              textAlign: 'center',
            }}
          >
            {result.error}
          </div>
        )}

        {/* Decoded fields */}
        {result.valid && (
          <>
            {/* Flag and format info */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <DataBox
                label="Формат"
                value={
                  result.isBounceable
                    ? 'User-friendly (bounceable)'
                    : 'User-friendly (non-bounceable)'
                }
              />
              <DataBox
                label="Workchain"
                value={`${result.workchain} (${result.workchain === 0 ? 'basechain' : 'masterchain'})`}
              />
              <DataBox
                label="Флаг"
                value={`${result.flagByte} -- ${result.flagMeaning}`}
                variant="highlight"
              />
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <DataBox
                label="Тестовая сеть"
                value={result.isTestOnly ? 'Да' : 'Нет'}
                variant={result.isTestOnly ? 'highlight' : 'default'}
              />
              <DataBox label="CRC16" value="Валиден" />
            </div>

            {/* Account hash */}
            <AddressField label="Hash аккаунта" value={result.hash} />

            {/* Format conversions */}
            <div
              style={{
                fontSize: 11,
                color: colors.textMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                fontWeight: 600,
                marginTop: 4,
              }}
            >
              Конвертация форматов
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <AddressField label="Bounceable" value={result.bounceable} />
              <AddressField label="Non-bounceable" value={result.nonBounceable} />
              <AddressField label="Raw" value={result.raw} />
            </div>
          </>
        )}

        {/* Empty state hint */}
        {!result.valid && !result.error && (
          <div
            style={{
              ...glassStyle,
              padding: '14px',
              fontSize: 12,
              color: colors.textMuted,
              textAlign: 'center',
              lineHeight: 1.6,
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
            fontSize: 11,
            color: colors.accent,
            textAlign: 'center',
            lineHeight: 1.5,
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
