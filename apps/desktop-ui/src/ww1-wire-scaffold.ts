/**
 * WW1 — combined RSP1b + TPS1b + AVP1b L1 wire scaffold.
 * Pass invent false · claimables false · dual-peer / live AV soak unpaid · ≠ ask ENV.
 */

export const WW1 = true as const;
export const WW1_STAMP = "ww1" as const;
export const WW1_PROOF_GATE = "verify:ww1" as const;
export const WW1_PASS_INVENT = false as const;
export const WW1_ASK_ENV = false as const;
export const WW1_SLICES = ["rsp1b", "tps1b", "avp1b"] as const;
