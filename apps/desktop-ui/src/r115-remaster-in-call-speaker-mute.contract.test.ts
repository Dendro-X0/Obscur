import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R115 remaster in-call speaker mute", () => {
  it("pins design · Soft L3 / conference / stranger hitch invent not claimed", () => {
    const design = readText(
      "specs/backend/r115-remaster-in-call-speaker-mute-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r115-remaster-in-call-speaker-mute.md");
    expect(design).toContain("speakerMuted");
    expect(design).toContain("data-speaker-muted");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("voice-dock-mute-speaker");
  });

  it("wires speaker mute without MainShell dump", () => {
    const dock = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    expect(dock).toContain("voice-dock-mute-speaker");
    expect(dock).toContain("data-speaker-muted");
    expect(dock).toContain("speakerMuted");
    expect(dock).not.toContain("@/app/features");
  });
});
