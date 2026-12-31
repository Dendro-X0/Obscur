import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  ACCOUNT_SPINE_SYNC_AS4,
  ACCOUNT_SPINE_SYNC_AS4_CHAT_PROTOCOL_OWNER,
  ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
  ACCOUNT_SPINE_SYNC_AS4_CONTINUITY_PASS_INVENT,
  ACCOUNT_SPINE_SYNC_AS4_GA_CLAIMABLE_INVENT,
  ACCOUNT_SPINE_SYNC_AS4_HONESTY_LINE,
  ACCOUNT_SPINE_SYNC_AS4_MAIN_SHELL_DUMP,
  ACCOUNT_SPINE_SYNC_AS4_NAMED_ASK,
  ACCOUNT_SPINE_SYNC_AS4_OWNER,
  ACCOUNT_SPINE_SYNC_AS4_PARENTS,
  ACCOUNT_SPINE_SYNC_AS4_PASS_INVENT,
  ACCOUNT_SPINE_SYNC_AS4_PROOF_GATE,
  ACCOUNT_SPINE_SYNC_AS4_PWA_IMPORT,
  ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS,
  ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS_INVENT,
  ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS_NAMED_ASK,
  ACCOUNT_SPINE_SYNC_AS4_SOFT_L3_INVENT,
  ACCOUNT_SPINE_SYNC_AS4_STAMP,
  ACCOUNT_SPINE_SYNC_CARRIER_KINDS,
  ACCOUNT_SPINE_SYNC_NOT_PASS,
  ACCOUNT_SPINE_SYNC_PLANE_A_PAYLOADS,
  ACCOUNT_SPINE_SYNC_PLANE_B_EXCLUSIONS,
  evaluateAccountSpineSyncReadiness,
} from "./account-spine-sync-as4";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("AS4 · Account sync carrier design · invent false · remote sync Pass named", () => {
  it("pins design · spec · tip · invent false · claimable true · Pass named", () => {
    const design = "specs/backend/as4-account-spine-sync-design-2026-12.md";
    const spec = "docs/frontend-spec-as4-account-spine-sync.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-13-as4-account-spine-sync.md";
    const law = "docs/program/account-spine-plane-a-law-2026-12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("AS4");
    expect(readText(design)).toContain("claimable");
    expect(readText(spec)).toContain("verify:as4-account-spine-sync");
    expect(readText(law)).toContain("L-SYNC-CARRIER-NOT-CHAT");
    expect(readText(law)).toContain("AS4");
    expect(ACCOUNT_SPINE_SYNC_AS4).toBe(true);
    expect(ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE).toBe(true);
    expect(ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS).toBe(true);
    expect(ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS_NAMED_ASK).toContain("remote sync Pass");
    expect(ACCOUNT_SPINE_SYNC_AS4_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_SYNC_AS4_CONTINUITY_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_SYNC_AS4_SOFT_L3_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_SYNC_AS4_GA_CLAIMABLE_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_SYNC_AS4_CHAT_PROTOCOL_OWNER).toBe(false);
    expect(ACCOUNT_SPINE_SYNC_AS4_PWA_IMPORT).toBe(false);
    expect(ACCOUNT_SPINE_SYNC_AS4_MAIN_SHELL_DUMP).toBe(false);
    expect(ACCOUNT_SPINE_SYNC_AS4_NAMED_ASK).toBe("AS4");
    expect(ACCOUNT_SPINE_SYNC_AS4_PROOF_GATE).toBe("verify:as4-account-spine-sync");
    expect(ACCOUNT_SPINE_SYNC_AS4_OWNER).toContain("account-spine-sync-as4");
    expect(ACCOUNT_SPINE_SYNC_AS4_STAMP).toBe("as4");
    expect(ACCOUNT_SPINE_SYNC_AS4_PARENTS).toContain("account-spine-as1");
    expect(ACCOUNT_SPINE_SYNC_AS4_PARENTS).toContain("account-spine-crm-as2");
    expect(ACCOUNT_SPINE_SYNC_AS4_PARENTS).toContain("account-spine-continuity-as3");
    expect(ACCOUNT_SPINE_SYNC_PLANE_A_PAYLOADS).toContain("crm_local_graph_edges");
    expect(ACCOUNT_SPINE_SYNC_PLANE_A_PAYLOADS).toContain("durable_identity_public_face");
    expect(ACCOUNT_SPINE_SYNC_PLANE_B_EXCLUSIONS).toContain("obscur_nostr_dm_timeline");
    expect(ACCOUNT_SPINE_SYNC_PLANE_B_EXCLUSIONS).toContain("soft_l3_session_state");
    expect(ACCOUNT_SPINE_SYNC_CARRIER_KINDS).toContain("decentralized_relay_account_state");
    expect(ACCOUNT_SPINE_SYNC_NOT_PASS).toContain("continuity_pass_claim");
    expect(ACCOUNT_SPINE_SYNC_NOT_PASS).toContain("soft_l3_fixed_claim");
    expect(ACCOUNT_SPINE_SYNC_NOT_PASS).not.toContain("remote_sync_pass_claim");
    expect(ACCOUNT_SPINE_SYNC_AS4_HONESTY_LINE).toContain("not Continuity Pass");
    const ready = evaluateAccountSpineSyncReadiness();
    expect(ready.as4).toBe(true);
    expect(ready.designLanded).toBe(true);
    expect(ready.claimable).toBe(true);
    expect(ready.remoteSyncPass).toBe(true);
    expect(ready.as2CrmParent).toBe(true);
    expect(ready.as3ContinuityParent).toBe(true);
    expect(ready.remoteSyncPassInvent).toBe(false);
    expect(ready.chatProtocolOwner).toBe(false);
  });

  it("wires ContinuityDoor stamp · AS1 child · package · rule · no PWA import", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("ACCOUNT_SPINE_SYNC_AS4_STAMP");
    expect(door).toContain("data-as4");
    expect(door).toContain("data-as3");

    const as1 = readText("apps/desktop-ui/src/account-spine-as1.ts");
    expect(as1).toContain("ACCOUNT_SPINE_SYNC_AS4_STAMP");
    expect(as1).toContain("account_sync_carrier_live_remote_sync_pass_named");

    const as4 = readText("apps/desktop-ui/src/account-spine-sync-as4.ts");
    expect(as4).not.toContain("apps/pwa/app/features/account-sync");
    expect(as4).toContain("ACCOUNT_SPINE_SYNC_AS4_PWA_IMPORT = false");

    const rule = readText(".cursor/rules/account-spine-plane-a.mdc");
    expect(rule).toContain("AS4");
    expect(rule).toContain("L-SYNC-CARRIER-NOT-CHAT");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:as4-account-spine-sync");
  });
});
