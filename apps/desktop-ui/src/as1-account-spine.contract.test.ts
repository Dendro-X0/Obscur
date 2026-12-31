import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  ACCOUNT_SPINE_AS1,
  ACCOUNT_SPINE_AS1_CHILDREN,
  ACCOUNT_SPINE_AS1_CONTINUITY_PASS_INVENT,
  ACCOUNT_SPINE_AS1_GA_CLAIMABLE_INVENT,
  ACCOUNT_SPINE_AS1_LAW,
  ACCOUNT_SPINE_AS1_MAIN_SHELL_DUMP,
  ACCOUNT_SPINE_AS1_NAMED_ASK,
  ACCOUNT_SPINE_AS1_OWNER,
  ACCOUNT_SPINE_AS1_PASS_INVENT,
  ACCOUNT_SPINE_AS1_PLANE_A,
  ACCOUNT_SPINE_AS1_PLANE_B,
  ACCOUNT_SPINE_AS1_PROOF_GATE,
  ACCOUNT_SPINE_AS1_REMOTE_SYNC_PASS_INVENT,
  ACCOUNT_SPINE_AS1_SOFT_L3_INVENT,
  ACCOUNT_SPINE_AS1_STAMP,
  evaluateAccountSpineReadiness,
} from "./account-spine-as1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("AS1 · Account Spine Plane A · invent false", () => {
  it("pins law · design · invent false · readiness", () => {
    const law = "docs/program/account-spine-plane-a-law-2026-12.md";
    const design = "specs/backend/as1-account-spine-design-2026-12.md";
    const spec = "docs/frontend-spec-as1-account-spine.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-13-as1-account-spine.md";
    expect(existsSync(join(REPO_ROOT, law))).toBe(true);
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(law)).toContain("L-PLANE-A-FIRST");
    expect(readText(law)).toContain("Plane B");
    expect(readText(design)).toContain("AS1");
    expect(ACCOUNT_SPINE_AS1).toBe(true);
    expect(ACCOUNT_SPINE_AS1_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_AS1_CONTINUITY_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_AS1_SOFT_L3_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_AS1_REMOTE_SYNC_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_AS1_GA_CLAIMABLE_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_AS1_MAIN_SHELL_DUMP).toBe(false);
    expect(ACCOUNT_SPINE_AS1_NAMED_ASK).toBe("AS1");
    expect(ACCOUNT_SPINE_AS1_PROOF_GATE).toBe("verify:as1-account-spine");
    expect(ACCOUNT_SPINE_AS1_OWNER).toContain("account-spine-as1");
    expect(ACCOUNT_SPINE_AS1_STAMP).toBe("as1");
    expect(ACCOUNT_SPINE_AS1_LAW).toContain("account-spine-plane-a-law");
    expect(ACCOUNT_SPINE_AS1_CHILDREN).toContain("pp1");
    expect(ACCOUNT_SPINE_AS1_CHILDREN).toContain("pp2");
    expect(ACCOUNT_SPINE_AS1_CHILDREN).toContain("as2");
    expect(ACCOUNT_SPINE_AS1_CHILDREN).toContain("as3");
    expect(ACCOUNT_SPINE_AS1_CHILDREN).toContain("as4");
    expect(ACCOUNT_SPINE_AS1_PLANE_A).toContain("durable_identity");
    expect(ACCOUNT_SPINE_AS1_PLANE_B).toContain("obscur_nostr");
    const ready = evaluateAccountSpineReadiness();
    expect(ready.l1Spine).toBe(true);
    expect(ready.continuityPassInvent).toBe(false);
    expect(ready.remoteSyncPassInvent).toBe(false);
  });

  it("wires create bind · AuthDoor stamp · package script · cursor rule", () => {
    const unlock = readText("apps/desktop-ui/src/auth/vite-passphrase-device-unlock.ts");
    expect(unlock).toContain("bindAccountSpineIdentityFace");
    expect(unlock).toContain("clearAccountSpineCrmOnIdentityRecreate");
    expect(unlock).toContain("mirrorViteIdentityRecordDurable");

    const residue = readText("apps/desktop-ui/src/settings/vite-settings-residue.ts");
    expect(residue).toContain("boundIdentityPublicKeyHex");

    const auth = readText("apps/desktop-ui/src/auth/AuthDoor.tsx");
    expect(auth).toContain("ACCOUNT_SPINE_AS1_STAMP");
    expect(auth).toContain("data-as1");

    const rule = readText(".cursor/rules/account-spine-plane-a.mdc");
    expect(rule).toContain("Plane A");
    expect(rule).toContain("L-VANITY-NOT-CONTACT");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:as1-account-spine");
  });
});
