/**
 * R124 / HFR6 — remaster voice dial defaults.
 * Lab invent honesty retained · stranger human copy for demo face.
 */

/** Local unanswered outgoing ring auto-end (ms). */
export const REMASTER_OUTGOING_RING_TIMEOUT_MS = 45_000;

/** Lab / agent honesty (may contain invent laundry). */
export const remasterRingTimeoutHonesty = (): string => (
  `Local ring timeout ${REMASTER_OUTGOING_RING_TIMEOUT_MS}ms · Soft L3 hung-dial invent not claimed · conference invent not claimed`
);

/** Stranger Settings Calls copy · no invent jargon. */
export const remasterRingTimeoutHumanCopy = (): string => (
  `Unanswered calls end after ${Math.round(REMASTER_OUTGOING_RING_TIMEOUT_MS / 1000)} seconds on this device`
);
