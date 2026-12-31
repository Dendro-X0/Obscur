import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { NETWORK_ADD_PEER_WAVE_A_STAMP } from "./trust/classify-add-peer-input";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Network Add Peer Wave A · unified paste", () => {
  it("stamps classifier + dialog + TrustDoor wiring", () => {
    expect(NETWORK_ADD_PEER_WAVE_A_STAMP).toBe("napwa");

    const dialog = readText("apps/desktop-ui/src/trust/TrustAddPeerDialog.tsx");
    expect(dialog).toContain("trust-add-paste");
    expect(dialog).toContain("trust-add-path-chip");
    expect(dialog).toContain("trust-add-advanced-toggle");
    expect(dialog).toContain("NETWORK_ADD_PEER_WAVE_A_STAMP");
    expect(dialog).toContain("Send invite");
    expect(dialog).toContain("Ingest invite");
    expect(dialog).toContain("classifyAddPeerInput");

    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("addPaste");
    expect(door).toContain("classifyAddPeerInput");
    expect(door).toContain("onAddPasteChange");

    const design = readText("specs/backend/network-add-peer-wave-a-design-2026-12.md");
    expect(design).toContain("L-ONE-PASTE");
    expect(design).toContain("L-CONSENT-DEFAULT");
  });
});
