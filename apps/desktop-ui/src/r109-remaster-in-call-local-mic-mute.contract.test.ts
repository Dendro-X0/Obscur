import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R109 remaster in-call local mic mute", () => {
  it("pins design · conference / video usable / stranger hitch invent not claimed", () => {
    const design = readText(
      "specs/backend/r109-remaster-in-call-local-mic-mute-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r109-remaster-in-call-local-mic-mute.md");
    expect(design).toContain("setLocalAudioMuted");
    expect(design).toContain("data-local-audio-muted");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/conference invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("voice-dock-mute-audio");
  });

  it("wires mute without MainShell dump", () => {
    const ports = readText("apps/desktop-ui/src/voice/ports.ts");
    const dock = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const lab = readText("apps/desktop-ui/src/voice/lab-voice-ports.ts");
    expect(ports).toContain("setLocalAudioMuted");
    expect(ports).toContain("localAudioMuted");
    expect(dock).toContain("voice-dock-mute-audio");
    expect(dock).toContain("data-local-audio-muted");
    expect(home).toContain("setLocalAudioMuted");
    expect(lab).toContain("setLocalAudioMuted");
    expect(home).not.toContain("@/app/features");
  });
});
