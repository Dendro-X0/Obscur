import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runRemasterFileTransferWireSoak } from "./private-trust/remaster-file-transfer-wire";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4-core file transfer remaster wire contract", () => {
  it("design locks memory CAS · DHT unsupported · productionDhtPass false", () => {
    const design = readText("specs/backend/g4-core-file-transfer-remaster-wire-design-2026-11.md");
    expect(design).toContain("casBlobTransport");
    expect(design).toContain("productionDhtPass false");
    expect(design).toMatch(/unsupported/i);
    expect(design).toContain("createRemasterFileTransferWire");
  });

  it("App wires casBlobTransport + Files honesty panel", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    const panel = readText("apps/desktop-ui/src/private-trust/FileTransferHonestyPanel.tsx");
    expect(app).toContain("createRemasterFileTransferWire");
    expect(app).toContain("attachCrossWindowCasBlob");
    expect(app).toContain("casBlobTransport={remasterCasBlobTransport}");
    expect(app).toContain("fileTransferWire={remasterFileTransferWire}");
    expect(door).toContain("FileTransferHonestyPanel");
    expect(panel).toContain("data-production-dht-pass=\"false\"");
    expect(panel).toContain("data-dht-unsupported=\"true\"");
    expect(app).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("wire soak never flips productionDhtPass", async () => {
    const result = await runRemasterFileTransferWireSoak();
    expect(result.ok).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.dhtUnsupportedThisRelease).toBe(true);
  });
});
