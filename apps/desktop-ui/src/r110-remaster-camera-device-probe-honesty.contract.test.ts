import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R110 remaster camera device probe honesty", () => {
  it("pins design · video usable Pass not claimed from device alone", () => {
    const design = readText(
      "specs/backend/r110-remaster-camera-device-probe-honesty-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r110-remaster-camera-device-probe-honesty.md");
    expect(design).toContain("probeCameraDevices");
    expect(design).toContain("hasCameraDevicePresent");
    expect(design).toContain("usable Pass not claimed");
    expect(design).not.toMatch(/video usable marketing Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("data-camera-device");
  });

  it("wires probe without inventing usable claim", () => {
    const probe = readText("apps/desktop-ui/src/voice/camera-device-probe.ts");
    const readiness = readText("apps/desktop-ui/src/voice/media-partial-readiness.ts");
    const panel = readText("apps/desktop-ui/src/voice/MediaPartialHonestyPanel.tsx");
    expect(probe).toContain("probeCameraDevices");
    expect(readiness).toContain("hasCameraDevicePresent");
    expect(readiness).toContain("Device listed · usable Pass not claimed");
    expect(readiness).toContain("videoUsableClaimable: input.hasCameraUsable && input.hasVideoSurface");
    expect(panel).toMatch(/probe(Camera|Media)Devices/);
    expect(panel).toContain("data-camera-device");
    expect(panel).not.toContain("@/app/features");
  });
});
