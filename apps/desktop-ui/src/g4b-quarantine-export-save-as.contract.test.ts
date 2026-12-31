import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("G4b quarantine export save-as", () => {
  it("pins design · G4c L3 not claimed", () => {
    const design = readText("specs/backend/g4b-quarantine-export-save-as-design-2026-11.md");
    expect(design).toContain("browser-save-as");
    expect(design).toContain("no shell open");
    expect(design).toContain("Landed");
    expect(design).not.toMatch(/G4c L3 self-send \*\*Pass\*\*/);
  });

  it("wires lab save-as · no shell open helpers", () => {
    const lab = readText("apps/desktop-ui/src/quarantine/lab-quarantine-ports.ts");
    const helper = readText("apps/desktop-ui/src/quarantine/browser-save-as.ts");
    const native = readText("apps/desktop-ui/src/quarantine/native-quarantine-ports.ts");
    expect(lab).toContain("browserSaveAsDownload");
    expect(lab).toContain("saveAs");
    expect(lab).not.toMatch(/from\s+["']@tauri-apps\/plugin-shell/);
    expect(lab).not.toContain("desktop_open_storage_path");
    expect(helper).toContain("download");
    expect(helper).not.toMatch(/from\s+["']@tauri-apps\/plugin-shell/);
    expect(native).toContain("pickSavePath");
    expect(native).not.toMatch(/from\s+["']@tauri-apps\/plugin-shell/);
  });

  it("pins MP3 Olm charter without inventing Pass", () => {
    const charter = readText("specs/backend/matrix-mp3-olm-class-charter-2026-11.md");
    expect(charter).toContain("vodozemac");
    expect(charter).toMatch(/ACK (required|locked)/);
    expect(charter).not.toMatch(/Olm\/E2EE\s*\*\*Pass\*\*/);
  });
});
