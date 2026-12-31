import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR7,
  HUMAN_FIRST_HFR7_CREATE_LEDE,
  HUMAN_FIRST_HFR7_NAMED_ASK,
  HUMAN_FIRST_HFR7_OWNER,
  HUMAN_FIRST_HFR7_PASS_INVENT,
  HUMAN_FIRST_HFR7_PROOF_GATE,
  HUMAN_FIRST_HFR7_UNLOCK_LEDE,
} from "./human-first-remaster-hfr7";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR7 · Unlock auth face UX polish · ≠ Pass invent", () => {
  it("pins design · frontend · Pass invent false", () => {
    const design = "specs/backend/human-first-remaster-hfr7-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr7.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("HFR7");
    expect(readText(design)).toContain("L-HUMAN-COPY");
    expect(readText(design)).toContain("Pass invent false");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr7");
    expect(readText(spec)).toContain("auth-actions--primary");
    expect(HUMAN_FIRST_HFR7).toBe(true);
    expect(HUMAN_FIRST_HFR7_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR7_NAMED_ASK).toBe("human-first-remaster HFR7");
    expect(HUMAN_FIRST_HFR7_PROOF_GATE).toBe("verify:human-first-remaster-hfr7");
    expect(HUMAN_FIRST_HFR7_OWNER).toContain("AuthDoor");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr7");
  });

  it("AuthDoor unlock/create · hfr7 stamp · full-width CTA · Continuity honesty", () => {
    const auth = readText("apps/desktop-ui/src/auth/AuthDoor.tsx");
    expect(auth).toContain('data-obscur-visual="hfr7"');
    expect(auth).toContain("auth-door-hero");
    expect(auth).toContain("auth-actions--primary");
    expect(auth).toContain("auth-actions--secondary");
    expect(auth).toContain("HUMAN_FIRST_HFR7_UNLOCK_LEDE");
    expect(auth).toContain("HUMAN_FIRST_HFR7_CREATE_LEDE");
    expect(auth).toContain('variant="ghost"');
    expect(auth).toContain('data-testid="auth-door-locked"');
    expect(auth).toContain('data-testid="auth-door-create"');
    expect(auth).toContain("matchAuthDoorShellLease");
    expect(auth).toContain("writeAuthDoorShellLease");
    expect(auth).toContain("clearAuthDoorShellLease");
    expect(auth).not.toMatch(/sessionStorage\.setItem\([^)]*passphrase/i);
    expect(HUMAN_FIRST_HFR7_UNLOCK_LEDE).toContain("Enter your passphrase to open Obscur");
    expect(HUMAN_FIRST_HFR7_UNLOCK_LEDE).toContain("Continuity");
    expect(HUMAN_FIRST_HFR7_UNLOCK_LEDE).not.toMatch(/Pass invent|Soft L3/i);
    expect(HUMAN_FIRST_HFR7_CREATE_LEDE).toContain("Choose a passphrase for this device");
    expect(HUMAN_FIRST_HFR7_CREATE_LEDE).toContain("Continuity");
    expect(auth).not.toMatch(/from ["']@\/app\/features/);
  });

  it("styles · full-width primary · lede contrast · hero rhythm · viewport center · seamless face", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR7");
    expect(css).toContain(".auth-door-hero");
    expect(css).toContain(".auth-actions--primary");
    expect(css).toContain(".auth-actions--secondary");
    expect(css).toContain("flex: 1 1 100%");
    // Locked gate centers in shell-wide · messenger stays align-content start
    expect(css).toContain(".shell-wide:has(> .auth-door-surface)");
    expect(css).toContain("align-content: center");
    expect(css).toMatch(/\.auth-door-surface\s*\{[\s\S]*?box-shadow:\s*none/);
    expect(css).toMatch(/\.auth-door-surface\s*\{[\s\S]*?background:\s*transparent/);
  });

  it("checkpoint · verify wired · demo kit checklist", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-human-first-remaster-hfr7.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");

    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr7\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr7.contract.test.ts",
    );
    expect(
      readText("docs/assets/demo/human-first-remaster-2026-12/presenter-checklist.md"),
    ).toContain("HFR7");
  });
});
