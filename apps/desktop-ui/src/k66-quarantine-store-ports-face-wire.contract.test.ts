/**
 * K66 / #2129 — L-BATCH: QuarantineStorePorts + native QuarantinePorts via store.
 * Soft L3 invent not claimed · AV invent not claimed · system shell open not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K66 QuarantineStorePorts + face wire", () => {
  it("pins design · L-BATCH · QuarantineStore · native face via store", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k66-quarantine-store-ports-face-wire-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K66");
    expect(design).toContain("QuarantineStorePorts");
    expect(design).toContain("AppData");
    expect(design).not.toMatch(/productionDhtPass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/quarantine/quarantine-store-ports.ts"),
      "utf8",
    );
    expect(ports).toContain("listItems");
    expect(ports).toContain("writeItems");
    expect(ports).toContain("writeContent");
    expect(ports).toContain("readContent");
    expect(ports).toContain("removeContent");
    expect(ports).toContain("pickSavePath");

    const nativeStore = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/quarantine/native-quarantine-store-ports.ts"),
      "utf8",
    );
    expect(nativeStore).toContain("createTauriAppDataFs");
    expect(nativeStore).toContain("index.v1.json");
    expect(nativeStore).not.toContain("@/app/features");
    expect(nativeStore).not.toMatch(/plugin-shell/);

    const nativeFace = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/quarantine/native-quarantine-ports.ts"),
      "utf8",
    );
    expect(nativeFace).toContain("createNativeQuarantineStorePorts");
    expect(nativeFace).toContain("store.listItems");
    expect(nativeFace).toContain("store.writeContent");
    expect(nativeFace).toContain("store.readContent");
    expect(nativeFace).toContain("store.removeContent");
    expect(nativeFace).toContain("allowSystemOpen: false");
    expect(nativeFace).not.toContain("createTauriAppDataFs");
    expect(nativeFace).not.toContain("index.v1.json");
    expect(nativeFace).not.toContain("@/app/features");
  });
});
