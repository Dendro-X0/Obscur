import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R44 remaster media Partial honesty", () => {
  it("pins design · video usable / conference / hitch Pass not claimed", () => {
    const design = readText(
      "specs/backend/r44-remaster-media-partial-honesty-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r44-remaster-media-partial-honesty.md");
    expect(design).toContain("Media Partial honesty");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/video usable Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/conference invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("media-partial-honesty-refresh");
  });

  it("wires panel without inventing conference or PWA dump", () => {
    const panel = readText("apps/desktop-ui/src/voice/MediaPartialHonestyPanel.tsx");
    const readiness = readText("apps/desktop-ui/src/voice/media-partial-readiness.ts");
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(panel).toContain("media-partial-honesty-refresh");
    expect(panel).toContain("video usable not claimed");
    expect(panel).toContain("conference invent not claimed");
    expect(panel).toContain("stranger hitch Pass not claimed");
    expect(readiness).toContain("evaluateMediaPartialReadiness");
    expect(readiness).toContain("hasCameraUsable: false");
    expect(readiness).toContain("hasConference: false");
    expect(settings).toContain("MediaPartialHonestyPanel");
    expect(panel).not.toContain("@/app/features");
    expect(settings).not.toContain("@/app/features");
  });
});
