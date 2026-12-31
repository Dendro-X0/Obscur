import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R127 remaster VoiceDock copy peer", () => {
  it("pins design · Soft L3 / conference / cross-device clipboard invent not claimed", () => {
    const design = readText(
      "specs/backend/r127-remaster-voice-dock-copy-peer-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r127-remaster-voice-dock-copy-peer.md");
    expect(design).toContain("voice-dock-copy-peer");
    expect(design).toContain("not claimed");
    expect(spec).toContain("voice-dock-copy-peer");
  });

  it("wires dock copy peer without MainShell dump", () => {
    const dock = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    expect(dock).toContain("voice-dock-copy-peer");
    expect(dock).toContain("status.peerId");
    expect(dock).toContain("copyMessagePlaintext");
    expect(dock).not.toContain("@/app/features");
  });
});
