import { randomInt } from "node:crypto";

// Crockford-style alphabet: no I, L, O, U to avoid misreading on the phone.
const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

/** Enquiry reference, e.g. TBB-7K2QH. ~33.5m combinations. */
export function createReference(): string {
  let out = "";
  for (let i = 0; i < 5; i++) out += ALPHABET[randomInt(ALPHABET.length)];
  return `TBB-${out}`;
}

export const REFERENCE_RE = /^TBB-[0-9A-HJKMNP-TV-Z]{5}$/;
