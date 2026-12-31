import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

/**
 * R5 — remaster 1:1 video surface · conference / video usable Pass not claimed from lab.
 */
describe("R5 remaster video", () => {
  it("pins R5 design claim language", () => {
    const design = readText("specs/backend/r5-remaster-video-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5-remaster-video.md");
    expect(design).toContain("L-FALLBACK");
    expect(design).toContain("lab_canvas");
    expect(design).toContain("video usable");
    expect(design).toContain("conference");
    expect(design).toContain("verify:r5");
    expect(spec).toContain("voice-video-start");
    expect(spec).toContain("voice-dock-camera-banner");
  });

  it("wires video CTA and dock panes without PWA features", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    const dock = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    const ports = readText("apps/desktop-ui/src/voice/ports.ts");
    const lab = readText("apps/desktop-ui/src/voice/lab-voice-ports.ts");
    expect(home + threadActions).toContain('data-testid="voice-video-start"');
    expect(home).toContain("onStartVoice(type)");
    expect(threadActions).toContain('onStartVoice("video")');
    expect(home).not.toContain("@/app/features");
    expect(dock).toContain("voice-dock-local-video");
    expect(dock).toContain("voice-dock-remote-video");
    expect(dock).toContain("voice-dock-camera-banner");
    expect(ports).toContain('VoiceCallType = "voice" | "video"');
    expect(lab).toContain("lab_canvas");
    expect(lab).toContain("voice_fallback");
  });
});
