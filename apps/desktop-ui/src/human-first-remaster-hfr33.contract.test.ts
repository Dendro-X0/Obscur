import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR33,
  HUMAN_FIRST_HFR33_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR33_NAMED_ASK,
  HUMAN_FIRST_HFR33_OWNER,
  HUMAN_FIRST_HFR33_PASS_INVENT,
  HUMAN_FIRST_HFR33_PROOF_GATE,
  HUMAN_FIRST_HFR33_STAMP,
  HUMAN_FIRST_HFR33_SURFACES,
} from "./human-first-remaster-hfr33";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR33 · Trust social roster · ≠ MainShell dump", () => {
  it("pins design · frontend · invent false · ladder", () => {
    const design = "specs/backend/human-first-remaster-hfr33-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr33.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("Trust contacts");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr33");
    expect(HUMAN_FIRST_HFR33).toBe(true);
    expect(HUMAN_FIRST_HFR33_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR33_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR33_NAMED_ASK).toBe("human-first-remaster HFR33");
    expect(HUMAN_FIRST_HFR33_PROOF_GATE).toBe("verify:human-first-remaster-hfr33");
    expect(HUMAN_FIRST_HFR33_OWNER).toContain("TrustDoor");
    expect(HUMAN_FIRST_HFR33_STAMP).toBe("hfr33");
    expect([...HUMAN_FIRST_HFR33_SURFACES]).toEqual([
      "trust-door--hfr33",
      "trust-contact-row--hfr33",
      "trust-roster",
      "trust-toolbar--hfr33",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr33");
  });

  it("wires dense roster · overflow actions · no PWA dump", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("trust-door--hfr33");
    expect(door).toContain("HUMAN_FIRST_HFR33_STAMP");
    expect(door).toContain("DropdownMenu");
    expect(door).toContain("editingLabelPeer");
    expect(door).toContain("Add contact");
    expect(door).toContain("trust-row-menu-");
    expect(door).toContain("TrustDirectoryChromeSurface");
    expect(door).not.toContain("@/app/features");
    expect(door).not.toMatch(/\bMainShell\b/);

    const row = readText("apps/desktop-ui/src/trust/TrustContactRow.tsx");
    expect(row).toContain("TrustContactRowSurface");
    expect(row).toContain("primaryAction");
    expect(row).not.toContain("@/app/features");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR33");
    expect(css).toContain("trust-door--hfr33");
    expect(css).toContain("trust-contact-row--hfr33");
    expect(css).toContain("trust-roster");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:human-first-remaster-hfr33");
  });
});
