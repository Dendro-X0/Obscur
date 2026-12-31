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
 * R3b — WebRTC local media wrap · peer hitch Pass not claimed from local-preview.
 */
describe("R3b remaster WebRTC", () => {
  it("pins R3b design claim language", () => {
    const design = readText("specs/backend/r3b-remaster-webrtc-voice-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r3b-remaster-webrtc.md");
    expect(design).toContain("L-HITCH-HONEST");
    expect(design).toContain("local-preview");
    expect(design).toContain("peer hitch Pass");
    expect(design).toContain("verify:r3b");
    expect(design).toContain("L-NO-FEATURES");
    expect(spec).toContain("voice-dock-hitch-banner");
    expect(spec).toContain("voice-dock-local-video-el");
  });

  it("wires webrtc ports without PWA features", () => {
    const webrtc = readText("apps/desktop-ui/src/voice/webrtc-voice-ports.ts");
    const media = readText("apps/desktop-ui/src/voice/media-access.ts");
    const ports = readText("apps/desktop-ui/src/voice/ports.ts");
    const dock = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    const lab = readText("apps/desktop-ui/src/voice/lab-voice-ports.ts");
    expect(webrtc).toContain('transport: "webrtc"');
    expect(webrtc).toContain("RTCPeerConnection");
    expect(webrtc).not.toMatch(/from ["']@\/app\/features/);
    expect(media).not.toMatch(/from ["']@\/app\/features/);
    expect(ports).toContain("getLocalStream");
    expect(ports).toContain("hasRemoteMedia");
    expect(ports).toContain("shouldShowPeerHitchBanner");
    expect(dock).toContain("voice-dock-hitch-banner");
    expect(dock).toContain("voice-dock-local-video-el");
    expect(lab).toContain("getLocalStream: () => null");
  });
});
