import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { QR_SCAN_WAVE_D_STAMP } from "./trust/qr-scan-wave-d";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("QR Scan Wave D · Add camera/image path", () => {
  it("stamps helpers + Add scan panel + Share Me OB3", () => {
    expect(QR_SCAN_WAVE_D_STAMP).toBe("qswd");

    const panel = readText("apps/desktop-ui/src/trust/TrustAddQrScanPanel.tsx");
    expect(panel).toContain("trust-add-qr-scan");
    expect(panel).toContain("trust-add-qr-scan-start");
    expect(panel).toContain("trust-add-qr-file");
    expect(panel).toContain("decodeQrFromImageData");
    expect(panel).toContain("QR_SCAN_WAVE_D_STAMP");

    const dialog = readText("apps/desktop-ui/src/trust/TrustAddPeerDialog.tsx");
    expect(dialog).toContain("TrustAddQrScanPanel");
    expect(dialog).toContain("QR_SCAN_WAVE_D_STAMP");
    expect(dialog).toContain("Scan QR");

    const share = readText("apps/desktop-ui/src/trust/ShareContactDialog.tsx");
    expect(share).toContain("trust-share-pairing-toggle");
    expect(share).toContain("encodeFriendCodeV3");
    expect(share).toContain("trust-share-copy-ob3");

    const classify = readText("apps/desktop-ui/src/trust/classify-add-peer-input.ts");
    expect(classify).toContain("decodeFriendCodeV3");
    expect(classify).toContain("OB3 pairing");

    const design = readText("specs/backend/qr-scan-wave-d-design-2026-12.md");
    expect(design).toContain("L-SCAN-INTO-PASTE");
    expect(design).toContain("L-OB3-PAIRING");
    expect(design).toContain("qswd");

    const frontend = readText("docs/frontend-spec-qr-scan-wave-d.md");
    expect(frontend).toContain("trust-add-qr-scan-start");
    expect(frontend).toContain("Show pairing code");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("\"jsqr\"");
  });
});
