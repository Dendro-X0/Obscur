import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  ACCOUNT_SPINE_SYNC_AS4,
  ACCOUNT_SPINE_SYNC_AS4B_NAMED_ASK,
  ACCOUNT_SPINE_SYNC_AS4B_PROOF_GATE,
  ACCOUNT_SPINE_SYNC_AS4B_STAMP,
  ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
  ACCOUNT_SPINE_SYNC_AS4_LIVE,
  ACCOUNT_SPINE_SYNC_AS4_PWA_IMPORT,
  ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS_INVENT,
  evaluateAccountSpineSyncReadiness,
} from "./account-spine-sync-as4";
import { ACCOUNT_SPINE_SYNC_RELAY_D_TAG, ACCOUNT_SPINE_SYNC_RELAY_KIND } from "./account-sync/account-state-relay";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("AS4b · live remaster account sync · remote sync Pass named", () => {
  it("pins design · tip · invent false · live landed · claimable true", () => {
    const design = "specs/backend/as4b-account-spine-sync-live-design-2026-12.md";
    const spec = "docs/frontend-spec-as4b-account-spine-sync-live.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-13-as4b-account-spine-sync-live.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("AS4b");
    expect(readText(design)).toContain("claimable");
    expect(readText(spec)).toContain("verify:as4b-account-spine-sync-live");
    expect(ACCOUNT_SPINE_SYNC_AS4).toBe(true);
    expect(ACCOUNT_SPINE_SYNC_AS4_LIVE).toBe(true);
    expect(ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE).toBe(true);
    expect(ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_SYNC_AS4_PWA_IMPORT).toBe(false);
    expect(ACCOUNT_SPINE_SYNC_AS4B_NAMED_ASK).toBe("live AS4 sync");
    expect(ACCOUNT_SPINE_SYNC_AS4B_PROOF_GATE).toBe("verify:as4b-account-spine-sync-live");
    expect(ACCOUNT_SPINE_SYNC_AS4B_STAMP).toBe("as4b");
    expect(ACCOUNT_SPINE_SYNC_RELAY_KIND).toBe(30078);
    expect(ACCOUNT_SPINE_SYNC_RELAY_D_TAG).toBe("obscur-account-state-v1");
    const ready = evaluateAccountSpineSyncReadiness();
    expect(ready.liveLanded).toBe(true);
    expect(ready.claimable).toBe(true);
    expect(ready.remoteSyncPass).toBe(true);
    expect(ready.remoteSyncPassInvent).toBe(false);
  });

  it("wires App resolve · ContinuityDoor card · no PWA import · package", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("resolveAccountSpineSyncPorts");
    expect(app).toContain("createViteAccountSpineSyncPorts");
    expect(app).toContain("accountSyncPorts={resolvedAccountSync.ports}");

    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("ContinuityAccountSyncCard");
    expect(door).toContain("data-as4b");
    expect(door).toContain("accountSyncPorts");

    const as4 = readText("apps/desktop-ui/src/account-spine-sync-as4.ts");
    expect(as4).not.toContain("apps/pwa/app/features/account-sync");
    expect(as4).toContain("ACCOUNT_SPINE_SYNC_AS4_LIVE = true");

    const vite = readText("apps/desktop-ui/src/account-sync/vite-account-spine-sync-ports.ts");
    expect(vite).not.toContain("apps/pwa/");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:as4b-account-spine-sync-live");

    const law = readText("docs/program/account-spine-plane-a-law-2026-12.md");
    expect(law).toContain("AS4b");
  });
});
