import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  TRUST_VISUAL_DONOR_WAVE2,
  TRUST_VISUAL_DONOR_WAVE2_INVENT_AESTHETIC,
  TRUST_VISUAL_DONOR_WAVE2_MAIN_SHELL_DUMP,
  TRUST_VISUAL_DONOR_WAVE2_NAMED_ASK,
  TRUST_VISUAL_DONOR_WAVE2_OWNER,
  TRUST_VISUAL_DONOR_WAVE2_PASS_INVENT,
  TRUST_VISUAL_DONOR_WAVE2_PROOF_GATE,
  TRUST_VISUAL_DONOR_WAVE2_STAMP,
  TRUST_VISUAL_DONOR_WAVE2_SURFACES,
} from "./trust-visual-donor-wave2";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("trust-visual-donor-wave2 · NetworkConnectionCard list migrate", () => {
  it("pins design · frontend · invent false", () => {
    const design = "specs/backend/trust-visual-donor-wave2-design-2026-12.md";
    const spec = "docs/frontend-spec-trust-visual-donor-wave2.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("NetworkConnectionCard");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:trust-visual-donor-wave2");
    expect(TRUST_VISUAL_DONOR_WAVE2).toBe(true);
    expect(TRUST_VISUAL_DONOR_WAVE2_PASS_INVENT).toBe(false);
    expect(TRUST_VISUAL_DONOR_WAVE2_MAIN_SHELL_DUMP).toBe(false);
    expect(TRUST_VISUAL_DONOR_WAVE2_INVENT_AESTHETIC).toBe(false);
    expect(TRUST_VISUAL_DONOR_WAVE2_NAMED_ASK).toBe("trust-visual-donor-wave2");
    expect(TRUST_VISUAL_DONOR_WAVE2_PROOF_GATE).toBe("verify:trust-visual-donor-wave2");
    expect(TRUST_VISUAL_DONOR_WAVE2_OWNER).toContain("TrustContactRowSurface");
    expect(TRUST_VISUAL_DONOR_WAVE2_STAMP).toBe("tvd2");
    expect([...TRUST_VISUAL_DONOR_WAVE2_SURFACES]).toEqual([
      "TrustContactRowSurface",
      "TrustDirectoryChromeSurface",
      "trust-door--tvd2",
    ]);
  });

  it("wires list-card density · human secondary · full-bleed chrome", () => {
    const row = readText("apps/desktop-ui/src/donor/TrustContactRowSurface.tsx");
    expect(row).toContain("data-trust-visual-donor=\"wave2\"");
    expect(row).toContain("h-12 w-12");
    expect(row).toContain("rounded-full");
    expect(row).not.toMatch(/from ["']@\/app\/features/);

    const contact = readText("apps/desktop-ui/src/trust/TrustContactRow.tsx");
    expect(contact).toContain("Trusted connection");
    expect(contact).toContain("humanStateLabel");
    expect(contact).toContain("TrustContactRowSurface");

    const chrome = readText("apps/desktop-ui/src/donor/TrustDirectoryChromeSurface.tsx");
    expect(chrome).toContain("data-trust-visual-donor=\"wave2\"");
    expect(chrome).toContain("min-h-[min(72vh,44rem)]");

    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("trust-door--tvd2");
    expect(door).toContain("data-trust-visual-donor=\"wave2\"");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("trust-door--tvd2");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:trust-visual-donor-wave2");
  });
});
