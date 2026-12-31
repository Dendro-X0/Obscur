/**
 * WW1 — RSP1b + TPS1b + AVP1b combined L1 wire scaffold · Pass invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { AV_CLAIMABLE } from "./av-pass";
import { REACTION_SYNC_CLAIMABLE } from "./rsp1-reaction-sync";
import { TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE } from "./tpd-sync-pass";
import {
  WW1,
  WW1_ASK_ENV,
  WW1_PASS_INVENT,
  WW1_PROOF_GATE,
  WW1_SLICES,
  WW1_STAMP,
} from "./ww1-wire-scaffold";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("WW1 · wire scaffold · claimables false", () => {
  it("stamps ww1 · slices · invent false · tip", () => {
    expect(WW1).toBe(true);
    expect(WW1_STAMP).toBe("ww1");
    expect(WW1_PROOF_GATE).toBe("verify:ww1");
    expect(WW1_PASS_INVENT).toBe(false);
    expect(WW1_ASK_ENV).toBe(false);
    expect([...WW1_SLICES]).toEqual(["rsp1b", "tps1b", "avp1b"]);
    expect(REACTION_SYNC_CLAIMABLE).toBe(true);
    expect(TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE).toBe(true);
    expect(AV_CLAIMABLE).toBe(true);

    const tip = "docs/handoffs/session-checkpoint-2026-12-12-ww1-wire-scaffold.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("densify CLOSED practical");
    expect(readText(tip)).toContain("WW1");
    expect(readText(tip)).toContain("Pass invent false");
  });
});
