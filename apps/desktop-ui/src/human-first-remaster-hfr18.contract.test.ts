import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR18,
  HUMAN_FIRST_HFR18_GALLERY_SUBTITLE,
  HUMAN_FIRST_HFR18_GALLERY_TITLE,
  HUMAN_FIRST_HFR18_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR18_NAMED_ASK,
  HUMAN_FIRST_HFR18_OWNER,
  HUMAN_FIRST_HFR18_PASS_INVENT,
  HUMAN_FIRST_HFR18_PROOF_GATE,
  HUMAN_FIRST_HFR18_SECURE_UPLOAD,
  HUMAN_FIRST_HFR18_STAMP,
} from "./human-first-remaster-hfr18";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR18 · Files vault grid · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr18-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr18.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("vault grid");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr18");
    expect(readText(spec)).toContain("VaultFileTile");
    expect(HUMAN_FIRST_HFR18).toBe(true);
    expect(HUMAN_FIRST_HFR18_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR18_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR18_NAMED_ASK).toBe("human-first-remaster HFR18");
    expect(HUMAN_FIRST_HFR18_PROOF_GATE).toBe("verify:human-first-remaster-hfr18");
    expect(HUMAN_FIRST_HFR18_OWNER).toContain("VaultFileTile");
    expect(HUMAN_FIRST_HFR18_STAMP).toBe("hfr18");
    expect(HUMAN_FIRST_HFR18_SECURE_UPLOAD).toBe("Secure Upload");
    expect(HUMAN_FIRST_HFR18_GALLERY_TITLE).toBe("Vault media");
    expect(HUMAN_FIRST_HFR18_GALLERY_SUBTITLE.toLowerCase()).toContain("sandbox");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr18");
  });

  it("wires vault tiles · Secure Upload · gallery copy · no PWA dump", () => {
    const tile = readText("apps/desktop-ui/src/storage/VaultFileTile.tsx");
    expect(tile).toContain("vault-file-tile");
    expect(tile).toContain("vault-file-tile-stage");
    expect(tile).toContain('data-testid="quarantine-item"');
    expect(tile).toContain('data-testid="quarantine-preview"');
    expect(tile).toContain('data-testid="quarantine-export"');
    expect(tile).toContain('data-testid="quarantine-discard"');
    expect(tile).toContain("data-lab-soak-panel");
    expect(tile).not.toContain("@/app/features");
    expect(tile).not.toMatch(/\bMainShell\b/);

    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("VaultFileTile");
    expect(panel).toContain("vault-files-grid");
    expect(panel).toContain('data-obscur-visual="hfr18"');

    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(door).toContain("HUMAN_FIRST_HFR18_SECURE_UPLOAD");
    expect(door).toContain("HUMAN_FIRST_HFR18_GALLERY_TITLE");
    expect(door).toContain("HUMAN_FIRST_HFR18_STAMP");
    expect(door).toContain('data-testid="storage-attach"');
    expect(door).toContain('data-testid="storage-media-gallery-open"');
    expect(door).not.toContain("@/app/features");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR18");
    expect(css).toContain("vault-files-grid");
    expect(css).toContain("vault-file-tile");
  });
});
