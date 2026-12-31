import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  FILES_FACES_WAVE3,
  FILES_FACES_WAVE3_AV_PASS,
  FILES_FACES_WAVE3_FAVORITES_PASS,
  FILES_FACES_WAVE3_MAIN_SHELL_DUMP,
  FILES_FACES_WAVE3_NAMED_ASK,
  FILES_FACES_WAVE3_OWNER,
  FILES_FACES_WAVE3_PASS_INVENT,
  FILES_FACES_WAVE3_PROOF_GATE,
  FILES_FACES_WAVE3_REMOTE_CATALOG_PASS,
  FILES_FACES_WAVE3_SOFT_L3_INVENT,
  FILES_FACES_WAVE3_STAMP,
  FILES_FACES_WAVE3_SURFACES,
} from "./files-faces-wave3";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("files faces Wave 3 · cloud Vault · docked preview", () => {
  it("pins design · frontend · honesty", () => {
    const design = "specs/backend/files-faces-wave3-design-2026-12.md";
    const spec = "docs/frontend-spec-files-faces-wave3.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-NO-INVENT-PASS");
    expect(readText(design)).toContain("VaultPreviewPane");
    expect(readText(design)).toContain("createPreviewObjectUrl");
    expect(readText(spec)).toContain("verify:files-faces-wave3");
    expect(readText(spec)).toContain("vault-preview-pane--ffw3");
    expect(FILES_FACES_WAVE3).toBe(true);
    expect(FILES_FACES_WAVE3_PASS_INVENT).toBe(false);
    expect(FILES_FACES_WAVE3_AV_PASS).toBe(false);
    expect(FILES_FACES_WAVE3_REMOTE_CATALOG_PASS).toBe(false);
    expect(FILES_FACES_WAVE3_FAVORITES_PASS).toBe(false);
    expect(FILES_FACES_WAVE3_SOFT_L3_INVENT).toBe(false);
    expect(FILES_FACES_WAVE3_MAIN_SHELL_DUMP).toBe(false);
    expect(FILES_FACES_WAVE3_NAMED_ASK).toBe("files faces Wave 3");
    expect(FILES_FACES_WAVE3_PROOF_GATE).toBe("verify:files-faces-wave3");
    expect(FILES_FACES_WAVE3_OWNER).toContain("VaultPreviewPane");
    expect(FILES_FACES_WAVE3_STAMP).toBe("ffw3");
    expect(FILES_FACES_WAVE3_SURFACES).toEqual([
      "vault-browser--ffw3",
      "vault-chrome--ffw3",
      "vault-preview-pane--ffw3",
    ]);
  });

  it("wires browser shell · pane · no features dump", () => {
    const pane = readText("apps/desktop-ui/src/storage/VaultPreviewPane.tsx");
    expect(pane).toContain("vault-preview-pane--ffw3");
    expect(pane).toContain("vault-preview-pane-expand");
    expect(pane).toContain("MediaPlayerChrome");
    expect(pane).toContain("FILES_FACES_WAVE3_STAMP");
    expect(pane).not.toMatch(/from ["']@\/app\/features/);

    const chrome = readText("apps/desktop-ui/src/storage/VaultChromeHeader.tsx");
    expect(chrome).toContain("vault-chrome--ffw3");
    expect(chrome).toContain("LayoutViewToggle");
    expect(chrome).toContain('testIdPrefix="vault-view"');
    expect(chrome).toContain("My files");
    expect(chrome).toContain("vault-chrome-filters");
    expect(chrome).toContain('data-empty={hasFiles ? "false" : "true"}');

    const toggle = readText("apps/desktop-ui/src/donor/LayoutViewToggle.tsx");
    expect(toggle).toContain("layout-view-toggle");
    expect(toggle).toContain("List view");
    expect(toggle).toContain("Grid view");

    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(door).toContain("vault-browser--ffw3");
    expect(door).toContain("FILES_FACES_WAVE3_STAMP");
    expect(door).toContain("viewMode={vaultViewMode}");
    expect(door).toContain("vault-browser-toolbar-secondary--empty");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("VaultPreviewPane");
    expect(panel).toContain("vault-browser-workspace");
    expect(panel).toContain("expandPreviewModal");
    expect(panel).toContain("vault-empty-stage");
    expect(panel).toContain("pt-quarantine--empty-stage");
    expect(panel).toContain("FILES_FACES_WAVE3_STAMP");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);

    const empty = readText("apps/desktop-ui/src/storage/FilesEmptyState.tsx");
    expect(empty).toContain("files-empty-state--ffw3");

    const tile = readText("apps/desktop-ui/src/storage/VaultFileTile.tsx");
    expect(tile).toContain("vault-file-tile--selected");
    expect(tile).toContain("data-layout");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("vault-browser--ffw3");
    expect(css).toContain("vault-chrome--ffw3");
    expect(css).toContain("vault-preview-pane--ffw3");
    expect(css).toContain("vault-browser-workspace");
    expect(css).toContain("vault-empty-stage");
  });
});
