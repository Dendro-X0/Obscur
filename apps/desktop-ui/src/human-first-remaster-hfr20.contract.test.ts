import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR20,
  HUMAN_FIRST_HFR20_CONTINUITY_PASS_INVENT,
  HUMAN_FIRST_HFR20_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR20_NAMED_ASK,
  HUMAN_FIRST_HFR20_OWNER,
  HUMAN_FIRST_HFR20_PASS_INVENT,
  HUMAN_FIRST_HFR20_PROOF_GATE,
  HUMAN_FIRST_HFR20_SCOPES,
  HUMAN_FIRST_HFR20_STAMP,
} from "./human-first-remaster-hfr20";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR20 · Continuity guided face · ≠ Continuity Pass invent", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr20-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr20.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("Continuity");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr20");
    expect(readText(spec)).toContain("ContinuityBackupCard");
    expect(HUMAN_FIRST_HFR20).toBe(true);
    expect(HUMAN_FIRST_HFR20_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR20_CONTINUITY_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR20_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR20_NAMED_ASK).toBe("human-first-remaster HFR20");
    expect(HUMAN_FIRST_HFR20_PROOF_GATE).toBe("verify:human-first-remaster-hfr20");
    expect(HUMAN_FIRST_HFR20_OWNER).toContain("ContinuityBackupCard");
    expect(HUMAN_FIRST_HFR20_STAMP).toBe("hfr20");
    expect(HUMAN_FIRST_HFR20_SCOPES.map((row) => row.id)).toEqual([
      "backup",
      "devices",
      "pair",
      "lab",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr20");
  });

  it("wires backup card · device rows · scope nav · no PWA dump", () => {
    const card = readText("apps/desktop-ui/src/continuity/ContinuityBackupCard.tsx");
    expect(card).toContain("continuity-backup-card");
    expect(card).toContain('data-testid="continuity-export"');
    expect(card).toContain('data-testid="continuity-import"');
    expect(card).toContain('data-testid="continuity-passphrase"');
    expect(card).not.toContain("@/app/features");
    expect(card).not.toMatch(/\bMainShell\b/);

    const row = readText("apps/desktop-ui/src/continuity/ContinuityDeviceRow.tsx");
    expect(row).toContain("continuity-device-row");
    expect(row).toContain("continuity-device-state-pill");
    expect(row).toContain("continuity-m5-revoke-");

    const nav = readText("apps/desktop-ui/src/continuity/ContinuityScopeNav.tsx");
    expect(nav).toContain("continuity-scope-nav");
    expect(nav).toContain("`continuity-scope-${scope.id}`");

    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("ContinuityBackupCard");
    expect(door).toContain("ContinuityDeviceRow");
    expect(door).toContain("ContinuityScopeNav");
    expect(door).toContain("HUMAN_FIRST_HFR20_STAMP");
    expect(door).toContain('continuityScope === "lab"');
    expect(door).not.toContain('className="continuity-secrets"');

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR20");
    expect(css).toContain("continuity-backup-card");
    expect(css).toContain("continuity-device-row");
    expect(css).toContain("continuity-scope-nav");
  });
});
