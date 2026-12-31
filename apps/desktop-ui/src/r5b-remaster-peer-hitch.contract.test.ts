import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R5b remaster peer hitch", () => {
  it("pins R5b design claim language", () => {
    const design = readText("specs/backend/r5b-remaster-peer-hitch-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5b-remaster-peer-hitch.md");
    expect(design).toContain("L-LOOPBACK-HONEST");
    expect(design).toContain("VoiceSignalingPort");
    expect(design).toContain("verify:r5b");
    expect(design).toContain("stranger hitch Pass");
    expect(spec).toContain("hasRemoteMedia");
  });

  it("wires signaling without PWA feature imports", () => {
    const signaling = readText("apps/desktop-ui/src/voice/signaling.ts");
    const webrtc = readText("apps/desktop-ui/src/voice/webrtc-voice-ports.ts");
    expect(signaling).toContain("createLabSignalingBus");
    expect(signaling).not.toMatch(/from ["']@\/app\/features/);
    expect(webrtc).toContain("autoAnswerOffers");
    expect(webrtc).toContain("publishOffer");
    expect(webrtc).not.toMatch(/from ["']@\/app\/features/);
  });
});
