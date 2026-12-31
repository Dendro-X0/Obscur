import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1678 remaster Voice voice dock you placeholder copy copy", () => {
  it("pins design · invent Pass not claimed", () => {
    const design = readText("specs/backend/r1678-remaster-voice-voice-dock-you-placeholder-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1678-remaster-voice-voice-dock-you-placeholder-copy-copy.md");
    expect(design).toContain("voice-dock-you-placeholder-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Olm invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("voice-dock-you-placeholder-copy-copy");
  });

  it("wires voice-dock-you-placeholder-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    expect(door).toContain("voice-dock-you-placeholder-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
