import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  TRUST_VISUAL_DONOR_WAVE1,
  TRUST_VISUAL_DONOR_WAVE1_INVENT_AESTHETIC,
  TRUST_VISUAL_DONOR_WAVE1_MAIN_SHELL_DUMP,
  TRUST_VISUAL_DONOR_WAVE1_NAMED_ASK,
  TRUST_VISUAL_DONOR_WAVE1_OWNER,
  TRUST_VISUAL_DONOR_WAVE1_PASS_INVENT,
  TRUST_VISUAL_DONOR_WAVE1_PROOF_GATE,
  TRUST_VISUAL_DONOR_WAVE1_STAMP,
  TRUST_VISUAL_DONOR_WAVE1_SURFACES,
} from "./trust-visual-donor-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("trust-visual-donor-wave1 · migrate shells · ≠ invent aesthetic", () => {
  it("pins design · frontend · invent false", () => {
    const design = "specs/backend/trust-visual-donor-wave1-design-2026-12.md";
    const spec = "docs/frontend-spec-trust-visual-donor-wave1.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("Course correction");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:trust-visual-donor-wave1");
    expect(TRUST_VISUAL_DONOR_WAVE1).toBe(true);
    expect(TRUST_VISUAL_DONOR_WAVE1_PASS_INVENT).toBe(false);
    expect(TRUST_VISUAL_DONOR_WAVE1_MAIN_SHELL_DUMP).toBe(false);
    expect(TRUST_VISUAL_DONOR_WAVE1_INVENT_AESTHETIC).toBe(false);
    expect(TRUST_VISUAL_DONOR_WAVE1_NAMED_ASK).toBe("trust-visual-donor-wave1");
    expect(TRUST_VISUAL_DONOR_WAVE1_PROOF_GATE).toBe("verify:trust-visual-donor-wave1");
    expect(TRUST_VISUAL_DONOR_WAVE1_OWNER).toContain("TrustContactRowSurface");
    expect(TRUST_VISUAL_DONOR_WAVE1_STAMP).toBe("tvd1");
    expect([...TRUST_VISUAL_DONOR_WAVE1_SURFACES]).toEqual([
      "TrustContactRowSurface",
      "TrustDirectoryChromeSurface",
      "trust-door--tvd1",
    ]);
  });

  it("wires donor surfaces into TrustDoor · no features dump", () => {
    const row = readText("apps/desktop-ui/src/donor/TrustContactRowSurface.tsx");
    expect(row).toContain("trust-contact-row-surface");
    expect(row).toContain("data-trust-visual-donor");
    expect(row).not.toMatch(/from ["']@\/app\/features/);

    const chrome = readText("apps/desktop-ui/src/donor/TrustDirectoryChromeSurface.tsx");
    expect(chrome).toContain("trust-directory-chrome");
    expect(chrome).toContain("trust-scope-nav");
    expect(chrome).not.toMatch(/from ["']@\/app\/features/);

    const contact = readText("apps/desktop-ui/src/trust/TrustContactRow.tsx");
    expect(contact).toContain("TrustContactRowSurface");
    expect(contact).not.toMatch(/from ["']@\/app\/features/);

    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("TrustDirectoryChromeSurface");
    expect(door).toContain("trust-door--tvd1");
    expect(door).toContain("data-trust-visual-donor");
    expect(door).toContain("HUMAN_FIRST_HFR33_STAMP");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
    expect(door).not.toMatch(/import\s+.*MainShell/);

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:trust-visual-donor-wave1");
  });
});
