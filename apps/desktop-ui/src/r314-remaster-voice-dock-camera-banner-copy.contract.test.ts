import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R314 remaster Voice dock camera banner copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r314-remaster-voice-dock-camera-banner-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r314-remaster-voice-dock-camera-banner-copy.md");
    expect(design).toContain("voice-dock-camera-banner-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("voice-dock-camera-banner-copy");
  });

  it("wires voice-dock-camera-banner-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    expect(door).toContain("voice-dock-camera-banner-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
