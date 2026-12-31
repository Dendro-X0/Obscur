/**
 * Phase N4 encrypted-face priority · cleartext ≠ north star · Olm invent false.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  PHASE_N4_CLEARTEXT_NORTH_STAR,
  PHASE_N4_DONE_CRITERIA,
  PHASE_N4_ENCRYPTED_FACE_STAMP,
  PHASE_N4_GA_CLAIMABLE_INVENT,
  PHASE_N4_NAMED_ASK,
  PHASE_N4_OLM_CLAIMABLE_INVENT,
  PHASE_N4_OLM_PASS_INVENT,
  PHASE_N4_PASS_INVENT,
  PHASE_N4_PROOF_GATE,
  PHASE_N4_SFU_PASS_INVENT,
  PHASE_N4_SOFT_L3_INVENT,
} from "./phase-n4-encrypted-face-priority";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("Phase N4 encrypted-face priority", () => {
  it("pins stamp · criteria · invent false · program note", () => {
    expect(PHASE_N4_ENCRYPTED_FACE_STAMP).toBe("n4-e2ee");
    expect(PHASE_N4_NAMED_ASK).toBe("Phase N4 encrypted-face priority");
    expect(PHASE_N4_PROOF_GATE).toBe("verify:phase-n4-encrypted-face-priority");
    expect(PHASE_N4_DONE_CRITERIA).toContain("cleartext Matrix = historical honesty only (≠ north star)");
    expect(PHASE_N4_CLEARTEXT_NORTH_STAR).toBe(false);
    expect(PHASE_N4_OLM_CLAIMABLE_INVENT).toBe(false);
    expect(PHASE_N4_OLM_PASS_INVENT).toBe(false);
    expect(PHASE_N4_SFU_PASS_INVENT).toBe(false);
    expect(PHASE_N4_SOFT_L3_INVENT).toBe(false);
    expect(PHASE_N4_GA_CLAIMABLE_INVENT).toBe(false);
    expect(PHASE_N4_PASS_INVENT).toBe(false);

    const note = "docs/program/phase-n4-encrypted-face-priority-2026-12.md";
    expect(existsSync(join(REPO, note))).toBe(true);
    expect(readText(note)).toContain("ciphertext");
    expect(readText(note)).toContain("verify:phase-n4-encrypted-face-priority");
  });

  it("wires Matrix face · composer · Megolm L1 · Soft L3 · package · cancel law", () => {
    const door = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(door).toContain("matrix-encrypted-face-priority");
    expect(door).toContain('data-cleartext-north-star="false"');
    expect(door).toMatch(/ciphertext/i);

    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain("cleartext ≠ north star");

    const composer = readText("apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx");
    expect(composer).toContain("composer-encryption-cue");
    expect(composer).toContain('data-encrypted-face-priority="true"');

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("encrypted-face priority");

    const megolm = readText("apps/desktop-ui/src/matrix/matrix-cs-client.ts");
    expect(megolm).toContain("matrixSendRoomEncrypted");

    const soft = readText("apps/desktop-ui/src/soft-l3-fixed.contract.test.ts");
    expect(soft.length).toBeGreaterThan(40);

    const ga4 = readText("apps/desktop-ui/src/ga4-matrix-olm.ts");
    expect(ga4).toMatch(/olmClaimable|OLM_CLAIMABLE/i);

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:phase-n4-encrypted-face-priority");

    const law = readText("docs/program/unachievable-features-cancel-law-2026-12.md");
    expect(law).toContain("Phase N4");
  });
});
