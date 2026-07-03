/**
 * Client-side replica of com.compliance.masking Java logic.
 * Never logs clear-text input values.
 */

const MASK_CHAR = 'X';

function isAlphanumeric(ch: string): boolean {
  return /[A-Za-z0-9]/.test(ch);
}

/** AccountNumberMasker — loop backward, preserve last 4 alphanumeric chars. */
export function maskAccount(val: string): string {
  if (!val) return '';
  const chars = val.split('');
  let revealedNumCount = 0;

  for (let i = chars.length - 1; i >= 0; i--) {
    if (isAlphanumeric(chars[i])) {
      if (revealedNumCount >= 4) {
        chars[i] = MASK_CHAR;
      } else {
        revealedNumCount++;
      }
    }
  }

  return chars.join('');
}

/** IfscMasker — loop forward, preserve first 4 alphanumeric chars (bank prefix). */
export function maskIFSC(val: string): string {
  if (!val) return '';
  const chars = val.split('');
  let revealedNumCount = 0;

  for (let i = 0; i < chars.length; i++) {
    if (isAlphanumeric(chars[i])) {
      if (revealedNumCount >= 4) {
        chars[i] = MASK_CHAR;
      } else {
        revealedNumCount++;
      }
    }
  }

  return chars.join('');
}
