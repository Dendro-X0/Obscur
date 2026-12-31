/**
 * Detect sealed T3 H-dc envelopes (base64 · magic `T3\x01`).
 * Remaster DM carrier / Obscur-Nostr fanout deliver plaintext — not T3.
 * Soft L3 invent false · ≠ delivered invent.
 */

const T3_MAGIC_0 = 0x54; // T
const T3_MAGIC_1 = 0x33; // 3
const T3_MAGIC_2 = 0x01;

export const isT3HdcEnvelope = (envelope: string): boolean => {
  const raw = envelope.trim();
  // Opaque T3 wire is base64 without whitespace; chat bodies often have spaces/newlines.
  if (!raw || /\s/.test(raw) || raw.length < 24) {
    return false;
  }
  try {
    const bin = typeof atob === "function"
      ? Uint8Array.from(atob(raw), (ch) => ch.charCodeAt(0))
      : null;
    if (!bin || bin.length < 19) {
      return false;
    }
    return bin[0] === T3_MAGIC_0
      && bin[1] === T3_MAGIC_1
      && bin[2] === T3_MAGIC_2;
  } catch {
    return false;
  }
};
