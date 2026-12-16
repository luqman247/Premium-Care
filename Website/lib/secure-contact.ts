/**
 * Ordinary e-mail and the contact form are not approved channels for CPR numbers
 * or health data (GDPR art. 32, PC-IG-003 §4.6).
 * Do not claim that secure e-mail is available until a solution is in operation.
 */
export const SECURE_CONTACT_NOTICE =
  "Send ikke CPR-nummer, helbredsoplysninger eller andre følsomme oplysninger i formularen eller i en almindelig e-mail. Ring til os, så aftaler vi en sikker måde";

export const CPR_ERROR =
  "Fjern CPR-nummeret, før du sender. Ring til os, hvis vi skal bruge det";

/** Ten digits starting with a valid day and month, with optional separator */
const CPR_PATTERN =
  /(?<!\d)(?:0[1-9]|[12]\d|3[01])(?:0[1-9]|1[0-2])\d{2}[\s-]{0,3}\d{4}(?!\d)/;

export function containsCpr(...values: string[]): boolean {
  return values.some((value) => CPR_PATTERN.test(value));
}
