import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1867 remaster Voice voice dock remote video aria label copy", () => {
  it("pins design · invent Pass not claimed · Matrix/Tor live deferred", () => {
    const design = readText("specs/backend/r1867-remaster-voice-voice-dock-remote-video-aria-label-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1867-remaster-voice-voice-dock-remote-video-aria-label-copy.md");
    expect(design).toContain("voice-dock-remote-video-aria-label-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("voice-dock-remote-video-aria-label-copy");
  });

  it("wires voice-dock-remote-video-aria-label-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    expect(door).toContain("voice-dock-remote-video-aria-label-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
