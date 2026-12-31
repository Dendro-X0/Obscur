import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R5c remaster carrier voice signal", () => {
  it("pins R5c design claim language", () => {
    const design = readText("specs/backend/r5c-remaster-carrier-voice-signal-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5c-remaster-carrier-voice-signal.md");
    expect(design).toContain("L-CODEC");
    expect(design).toContain("obscur.voice.signal.v1");
    expect(design).toContain("verify:r5c");
    expect(design).toContain("stranger hitch Pass");
    expect(spec).toContain("stranger hitch Pass");
  });

  it("wires codec + deliver adapter without PWA feature imports", () => {
    const codec = readText("apps/desktop-ui/src/voice/voice-call-signal.ts");
    const deliver = readText("apps/desktop-ui/src/voice/deliver-voice-signaling.ts");
    expect(codec).toContain("VOICE_SIGNAL_PREFIX");
    expect(codec).toContain("encodeVoiceSignal");
    expect(codec).not.toMatch(/from ["']@\/app\/features/);
    expect(deliver).toContain("createDeliverVoiceSignalingPort");
    expect(deliver).toContain("ingestPlaintext");
    expect(deliver).not.toMatch(/from ["']@\/app\/features/);
  });
});
