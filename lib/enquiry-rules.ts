/**
 * Checks the enquiry form and its API agree on. Kept free of imports, so the
 * browser does not download a validation library to use them.
 */

/** A phone number is optional and may be written any way, but if given it must hold enough digits to call. */
export const PHONE_MESSAGE = "Please enter a full phone number with country code, or leave it empty"

export function isUsablePhone(value: string): boolean {
  const text = value.trim()
  // \p{Nd} is a digit in any script: buyers in the Gulf may type ٠١٢ instead of 012.
  return text === "" || (text.match(/\p{Nd}/gu)?.length ?? 0) >= 6
}

/** Catches typing slips before sending; the server applies the strict check. */
export function looksLikeEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}
