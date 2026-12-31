/**
 * PD4 / PHASE-PRODUCT-DEPTH — Composer/Files empty CTAs.
 * Soft L3 invent not claimed · AV invent not claimed · Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("PD4 Composer / Files empty CTAs", () => {
  it("pins design · non-claims", () => {
    const design = readText("specs/backend/pd4-composer-files-empty-cta-design-2026-11.md");
    expect(design).toContain("PD4");
    expect(design).toContain("FilesEmptyState");
    expect(design).toContain("REMASTER_OPEN_FILES_DOOR_EVENT");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV\s*\*\*Pass\*\*/);

    const charter = readText("specs/backend/phase-product-depth-charter-2026-11.md");
    expect(charter).toContain("PD4");
  });

  it("wires Files header · empty · StorageDoor · EmptyThread · deep-link", () => {
    const header = readText("apps/desktop-ui/src/storage/FilesProductHeader.tsx");
    expect(header).toContain("files-product-header");
    expect(header).not.toContain("copyMessagePlaintext");

    const empty = readText("apps/desktop-ui/src/storage/FilesEmptyState.tsx");
    expect(empty).toContain("quarantine-empty");
    expect(empty).toContain("files-empty-cta");
    expect(empty).not.toContain("copyMessagePlaintext");

    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(door).toContain("FilesProductHeader");
    expect(door).toContain("FilesSummaryStrip");
    expect(door).toContain("onEmptyPrimaryAction");

    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("FilesEmptyState");
    expect(panel).toContain("onEmptyPrimaryAction");

    const emptyThread = readText("apps/desktop-ui/src/private-trust/chrome/EmptyThreadView.tsx");
    expect(emptyThread).toContain("onOpenFiles");
    expect(emptyThread).toContain("empty-open-files");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("REMASTER_OPEN_FILES_DOOR_EVENT");
    expect(home).toContain("onOpenFiles");

    const open = readText("apps/desktop-ui/src/storage/open-files-door-event.ts");
    expect(open).toContain("dispatchRemasterOpenFilesDoor");
  });
});
