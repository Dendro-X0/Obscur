import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R3c remaster voice resolve", () => {
  it("pins R3c design claim language", () => {
    const design = readText("specs/backend/r3c-remaster-voice-resolve-design-2026-11.md");
    expect(design).toContain("L-LAB-DEFAULT");
    expect(design).toContain("L-OPT-IN");
    expect(design).toContain("OBSCUR_DESKTOP_UI_WEBRTC_VOICE");
    expect(design).toContain("verify:r3c");
    expect(design).toContain("stranger hitch");
  });

  it("pins hub CX browser-capable webrtc prefer (≠ CI flip)", () => {
    const hub = readText("specs/backend/hub-vite-webrtc-voice-resolve-design-2026-11.md");
    const resolve = readText("apps/desktop-ui/src/voice/resolve-voice-ports.ts");
    expect(hub).toContain("RTCPeerConnection");
    expect(hub).toContain("forceLabStubs");
    expect(resolve).toContain("isDesktopUiWebrtcRuntimeCapable");
    expect(resolve).toContain("webrtcRuntimeCapable");
  });

  it("wires App resolve without PWA feature imports", () => {
    const resolve = readText("apps/desktop-ui/src/voice/resolve-voice-ports.ts");
    const app = readText("apps/desktop-ui/src/App.tsx");
    const env = readText("apps/desktop-ui/src/vite-env.d.ts");
    expect(resolve).toContain("resolveDesktopUiVoicePorts");
    expect(resolve).toContain("readDesktopUiWebrtcVoiceOptIn");
    expect(resolve).not.toMatch(/from ["']@\/app\/features/);
    expect(app).toContain("resolveDesktopUiVoicePorts");
    expect(app).toContain("createWebrtcVoicePorts");
    expect(app).toContain("resolvedVoice.ports");
    expect(env).toContain("OBSCUR_DESKTOP_UI_WEBRTC_VOICE");
  });
});
