import type { LtsvRecord } from './types.js';
import { isValidLabel, isValidValue } from './validator.js';

type LtsvField = {
  label: string;
  value: string;
};

/**
 * split to label and value from field
 *
 * @private
 * @param chunk
 * @param strict
 * @throws {SyntaxError}
 * @throws {TypeError}
 */
function splitField(chunk: string | undefined, strict: boolean): LtsvField {
  if (chunk === undefined) {
    throw new TypeError('chunk is undefined');
  }

  const index = chunk.indexOf(':');

  if (index === -1) {
    throw new SyntaxError(`field separator is not found: "${chunk}"`);
  }

  const label = chunk.slice(0, index);
  const value = chunk.slice(index + 1);

  if (strict && !isValidLabel(label)) {
    throw new SyntaxError(`unexpected character in label: "${label}"`);
  }

  if (strict && !isValidValue(value)) {
    throw new SyntaxError(`unexpected character in value: "${value}"`);
  }

  return {
    label,
    value
  };
}

/**
 * parse LTSV record
 *
 * @private
 * @param line
 * @param strict
 */
function baseParseLine(line: string | undefined, strict: boolean): LtsvRecord {
  const fields = String(line)
    .replace(/(?:\r?\n)+$/, '')
    .split('\t');

  const record: LtsvRecord = {};

  for (let i = 0, len = fields.length; i < len; ++i) {
    const { label, value } = splitField(fields[i], strict);

    if (label === '__proto__') {
      // Define a normal field without invoking the inherited setter.
      Object.defineProperty(record, label, {
        value,
        enumerable: true,
        configurable: true,
        writable: true
      });
    } else {
      record[label] = value;
    }
  }

  return record;
}

/**
 * parse LTSV text
 *
 * @private
 * @param text
 * @param strict
 */
function baseParse(text: string, strict: boolean): LtsvRecord[] {
  const lines = String(text)
    .replace(/(?:\r?\n)+$/, '')
    .split(/\r?\n/);

  const records: LtsvRecord[] = [];

  for (let i = 0, len = lines.length; i < len; ++i) {
    records[i] = baseParseLine(lines[i], strict);
  }

  return records;
}

/**
 * parse LTSV text
 *
 * @param text
 */
export function parse(text: string): LtsvRecord[] {
  return baseParse(text, false);
}

/**
 * parse LTSV record
 *
 * @param line
 */
export function parseLine(line: string): LtsvRecord {
  return baseParseLine(line, false);
}

/**
 * parse LTSV text
 *
 * @param text
 */
export function parseStrict(text: string): LtsvRecord[] {
  return baseParse(text, true);
}

/**
 * parse LTSV record
 *
 * @param line
 */
export function parseLineStrict(line: string): LtsvRecord {
  return baseParseLine(line, true);
}
