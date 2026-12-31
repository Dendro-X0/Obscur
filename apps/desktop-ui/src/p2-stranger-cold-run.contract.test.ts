import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  P2_STRANGER_COLD_RUN_ASK_ENV,
  P2_STRANGER_COLD_RUN_DOORS,
  P2_STRANGER_COLD_RUN_NAMED_ASK,
  P2_STRANGER_COLD_RUN_PEER_DM_DELIVERY_INVENT,
  P2_STRANGER_COLD_RUN_PROOF_GATE,
  P2_STRANGER_COLD_RUN_RECONFIRM_CLAIMABLE,
  P2_STRANGER_COLD_RUN_SOFT_INVENT,
  P2_STRANGER_COLD_RUN_SOFT_L3_FIXED_INVENT,
  P2_STRANGER_COLD_RUN_SOAK,
  P2_STRANGER_COLD_RUN_TIP,
  P2_STRANGER_COLD_RUN_VITE_LAB_PASS_INVENT,
} from "./p2-stranger-cold-run";

const root = resolve(import.meta.dirname, "../../..");

describe("P2.2 · stranger cold-run reconfirm", () => {
  it("honesty fence · doors · soak + tip present", () => {
    expect(P2_STRANGER_COLD_RUN_NAMED_ASK).toBe("P2.2 stranger cold-run");
    expect(P2_STRANGER_COLD_RUN_SOFT_INVENT).toBe(false);
    expect(P2_STRANGER_COLD_RUN_SOFT_L3_FIXED_INVENT).toBe(false);
    expect(P2_STRANGER_COLD_RUN_VITE_LAB_PASS_INVENT).toBe(false);
    expect(P2_STRANGER_COLD_RUN_PEER_DM_DELIVERY_INVENT).toBe(false);
    expect(P2_STRANGER_COLD_RUN_ASK_ENV).toBe(false);
    expect(P2_STRANGER_COLD_RUN_RECONFIRM_CLAIMABLE).toBe(true);
    expect(P2_STRANGER_COLD_RUN_DOORS).toEqual([
      "create_or_unlock",
      "chats_dm_face",
      "network_trust",
      "files",
      "settings",
    ]);
    expect(P2_STRANGER_COLD_RUN_PROOF_GATE).toBe("verify:p2-stranger-cold-run");

    const soak = readFileSync(resolve(root, P2_STRANGER_COLD_RUN_SOAK), "utf8");
    expect(soak).toContain("P2.2");
    expect(soak).toContain("Soft invent false");

    const tip = readFileSync(resolve(root, P2_STRANGER_COLD_RUN_TIP), "utf8");
    expect(tip).toContain("P2.2");
    expect(tip).toContain("Soft invent false");
  });
});
