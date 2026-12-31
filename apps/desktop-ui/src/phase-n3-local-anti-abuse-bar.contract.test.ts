/**
 * Phase N3 local anti-abuse bar · global bot Pass not offered.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  PHASE_N3_CONTINUITY_PASS_INVENT,
  PHASE_N3_GA_CLAIMABLE_INVENT,
  PHASE_N3_GLOBAL_BOT_PASS_OFFERED,
  PHASE_N3_LOCAL_ANTI_ABUSE_BAR,
  PHASE_N3_LOCAL_ANTI_ABUSE_STAMP,
  PHASE_N3_NAMED_ASK,
  PHASE_N3_PASS_INVENT,
  PHASE_N3_PROOF_GATE,
  PHASE_N3_SOFT_L3_INVENT,
} from "./phase-n3-local-anti-abuse-bar";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("Phase N3 local anti-abuse bar", () => {
  it("pins stamp · bar rows · invent false · program note", () => {
    expect(PHASE_N3_LOCAL_ANTI_ABUSE_STAMP).toBe("n3-abuse");
    expect(PHASE_N3_NAMED_ASK).toBe("Phase N3 local anti-abuse bar");
    expect(PHASE_N3_PROOF_GATE).toBe("verify:phase-n3-local-anti-abuse-bar");
    expect(PHASE_N3_LOCAL_ANTI_ABUSE_BAR).toContain("invite / trust-before-dial (Trust CRM)");
    expect(PHASE_N3_LOCAL_ANTI_ABUSE_BAR).toContain("inbound media quarantine sandbox");
    expect(PHASE_N3_GLOBAL_BOT_PASS_OFFERED).toBe(false);
    expect(PHASE_N3_PASS_INVENT).toBe(false);
    expect(PHASE_N3_SOFT_L3_INVENT).toBe(false);
    expect(PHASE_N3_GA_CLAIMABLE_INVENT).toBe(false);
    expect(PHASE_N3_CONTINUITY_PASS_INVENT).toBe(false);

    const note = "docs/program/phase-n3-local-anti-abuse-bar-2026-12.md";
    expect(existsSync(join(REPO, note))).toBe(true);
    expect(readText(note)).toMatch(/not the bar/i);
    expect(readText(note)).toContain("verify:phase-n3-local-anti-abuse-bar");
  });

  it("wires product honesty · gates exist · package script · cancel law", () => {
    const trust = readText("apps/desktop-ui/src/trust/ConnectionProfileTrustSafetyChrome.tsx");
    expect(trust).toContain("connection-profile-anti-abuse-bar");
    expect(trust).toMatch(/global bot farm Pass not offered/i);

    const blocklist = readText("apps/desktop-ui/src/settings/BlocklistCrmPanel.tsx");
    expect(blocklist).toContain("global bot Pass not offered");

    const trustDoor = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(trustDoor).toContain("global bot Pass not offered");

    const unlock = readText("apps/desktop-ui/src/auth/unlock-attempt-rate-limit.ts");
    expect(unlock).toContain("checkUnlockRateLimit");

    const invite = readText("packages/obscur-private-trust-engine/src/private-trust-invite.ts");
    expect(invite).toContain("TRUST_INVITE_PREFIX");

    const quarantine = readText("apps/desktop-ui/src/quarantine/native-quarantine-ports.ts");
    expect(quarantine).toContain("quarantine");

    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain("not a global anti-bot farm");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:phase-n3-local-anti-abuse-bar");

    const law = readText("docs/program/unachievable-features-cancel-law-2026-12.md");
    expect(law).toContain("Phase N3");
  });
});
