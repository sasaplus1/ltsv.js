/**
 * validate label
 *
 * @param label
 */
export function isValidLabel(label: string): boolean {
  return /^[0-9A-Za-z_.-]+$/.test(label);
}

/**
 * validate for value
 *
 * @param value
 */
export function isValidValue(value: string): boolean {
  // LTSV excludes four ASCII bytes. UTF-8 multibyte sequences contain none of them.
  return !/[\x00\t\n\r]/.test(value);
}
