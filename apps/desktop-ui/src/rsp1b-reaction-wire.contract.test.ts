/**
 * RSP1b — remaster reaction peer publish+hydrate scaffold.
 * Soft L3 invent not claimed · REACTION_SYNC_CLAIMABLE false · dual-peer proof unpaid.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  createLabReactionSyncPorts,
  resetLabReactionSyncBus,
} from "./reaction-sync";
import { MESSAGE_REACTION_EMOJI } from "./private-trust/chrome/message-reaction-emoji";
import {
  classifyRsp1ReactionSyncReadiness,
  REACTION_SYNC_CLAIMABLE,
  RSP1B,
  RSP1B_OBSERVED,
  RSP1B_OWNER,
  RSP1B_PROOF_GATE,
  RSP1B_STAMP,
  RSP1_PASS_INVENT,
} from "./rsp1-reaction-sync";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("RSP1b · reaction peer wire scaffold · claimable false", () => {
  it("stamps rsp1b · observed Blocked (proof) · invent false", () => {
    expect(RSP1B).toBe(true);
    expect(RSP1B_STAMP).toBe("rsp1b");
    expect(RSP1B_PROOF_GATE).toBe("verify:rsp1b");
    expect(RSP1B_OWNER).toContain("reaction-sync");
    expect(REACTION_SYNC_CLAIMABLE).toBe(true);
    expect(RSP1_PASS_INVENT).toBe(false);

    const observed = classifyRsp1ReactionSyncReadiness(RSP1B_OBSERVED);
    expect(observed.classification).toBe("Blocked");
    expect(observed.blockReason).toBe("proof");
    expect(observed.outboundPublishReady).toBe(true);
    expect(observed.inboundHydrateReady).toBe(true);
    expect(observed.dualPeerProofReady).toBe(false);
    expect(observed.reactionSyncClaimable).toBe(false);
  });

  it("lab peer-bus publish+hydrate round-trips · ≠ localStorage-only", async () => {
    resetLabReactionSyncBus();
    const ports = createLabReactionSyncPorts();
    const emoji = MESSAGE_REACTION_EMOJI[0];
    await ports.publishReaction({
      profileId: "p1",
      messageId: "m1",
      emoji,
      active: true,
    });
    const hydrated = await ports.hydrateReactions("p1", "m1");
    expect(hydrated[emoji]).toBe(1);
    const applied = await ports.applyHydratedReactions("p1", "m1", hydrated);
    expect(applied[emoji]).toBe(1);
  });

  it("wires App + Home · tip pins rsp1b · design slice", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("createLabReactionSyncPorts");
    expect(app).toContain("reactionSyncPorts=");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("reactionSyncPorts");
    expect(home).toContain("publishReaction");
    expect(home).not.toMatch(/from ["']@\/app\/features/);

    const tip = "docs/handoffs/session-checkpoint-2026-12-12-ww1-wire-scaffold.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("rsp1b");
    expect(readText(tip)).toContain("REACTION_SYNC_CLAIMABLE");

    const design = readText("specs/backend/rsp1-reaction-sync-pass-design-2026-12.md");
    expect(design).toContain("RSP1b");
  });
});
