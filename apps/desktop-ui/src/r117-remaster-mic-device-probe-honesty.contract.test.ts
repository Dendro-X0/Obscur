import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R117 remaster mic device probe honesty", () => {
  it("pins design · video usable Pass not claimed", () => {
    const design = readText(
      "specs/backend/r117-remaster-mic-device-probe-honesty-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r117-remaster-mic-device-probe-honesty.md");
    expect(design).toContain("probeMediaDevices");
    expect(design).toContain("hasMicDevicePresent");
    expect(design).toContain("mic_device");
    expect(design).toContain("not claimed");
    expect(spec).toContain("data-mic-device");
  });

  it("wires mic probe without inventing usable claim", () => {
    const probe = readText("apps/desktop-ui/src/voice/camera-device-probe.ts");
    const readiness = readText("apps/desktop-ui/src/voice/media-partial-readiness.ts");
    const panel = readText("apps/desktop-ui/src/voice/MediaPartialHonestyPanel.tsx");
    expect(probe).toContain("probeMediaDevices");
    expect(probe).toContain("hasMicDevicePresent");
    expect(readiness).toContain("mic_device");
    expect(readiness).toContain("hasMicDevicePresent");
    expect(panel).toContain("probeMediaDevices");
    expect(panel).toContain("data-mic-device");
    expect(panel).not.toContain("@/app/features");
  });
});
