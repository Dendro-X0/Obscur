import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R112 remaster in-call local video mute", () => {
  it("pins design · video usable / conference / stranger hitch invent not claimed", () => {
    const design = readText(
      "specs/backend/r112-remaster-in-call-local-video-mute-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r112-remaster-in-call-local-video-mute.md");
    expect(design).toContain("setLocalVideoMuted");
    expect(design).toContain("data-local-video-muted");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/video usable marketing Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("voice-dock-mute-video");
  });

  it("wires video mute without MainShell dump", () => {
    const ports = readText("apps/desktop-ui/src/voice/ports.ts");
    const dock = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const webrtc = readText("apps/desktop-ui/src/voice/webrtc-voice-ports.ts");
    expect(ports).toContain("setLocalVideoMuted");
    expect(ports).toContain("localVideoMuted");
    expect(dock).toContain("voice-dock-mute-video");
    expect(dock).toContain("data-local-video-muted");
    expect(home).toContain("setLocalVideoMuted");
    expect(webrtc).toContain("setLocalVideoMuted");
    expect(home).not.toContain("@/app/features");
  });
});
