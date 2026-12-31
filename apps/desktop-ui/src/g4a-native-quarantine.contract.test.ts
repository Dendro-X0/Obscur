import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("G4a native remaster quarantine persist", () => {
  it("pins investigation + design · G4c L3 not claimed", () => {
    const inv = readText("specs/backend/g4-remaster-quarantine-storage-ux-investigation-2026-11.md");
    const design = readText("specs/backend/g4a-native-quarantine-persist-design-2026-11.md");
    expect(inv).toContain("G4a");
    expect(inv).toContain("in-memory");
    expect(design).toContain("L-NO-SYSTEM-OPEN");
    expect(design).toContain("native-quarantine-ports.ts");
    expect(design).toContain("Landed (L1)");
    expect(design).not.toMatch(/G4c L3 self-send \*\*Pass\*\*/);
  });

  it("wires resolve + native ports without PWA features or shell open", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    const native = readText("apps/desktop-ui/src/quarantine/native-quarantine-ports.ts");
    const fs = readText("apps/desktop-ui/src/quarantine/appdata-fs.ts");
    const resolve = readText("apps/desktop-ui/src/quarantine/resolve-quarantine-ports.ts");
    expect(app).toContain("resolveDesktopUiQuarantinePorts");
    expect(app).toContain("createNativeQuarantinePorts");
    expect(app).toContain("quarantinePorts={resolvedQuarantine.ports}");
    expect(native).toContain("relativePathBelongsToProfileQuarantine");
    expect(native).toContain("allowSystemOpen: false");
    expect(native).not.toMatch(/from\s+["']@\/app\/features/);
    expect(fs).not.toMatch(/from\s+["']@tauri-apps\/plugin-shell/);
    expect(fs).not.toContain("desktop_open_storage_path");
    expect(fs).not.toMatch(/from\s+["']@\/app\/features/);
    expect(resolve).toContain("resolveDesktopUiAdapterSource");
  });
});
