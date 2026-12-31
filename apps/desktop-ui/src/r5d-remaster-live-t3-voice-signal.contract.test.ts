import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R5d remaster live T3 voice-signal", () => {
  it("pins R5d design claim language", () => {
    const design = readText("specs/backend/r5d-remaster-live-t3-voice-signal-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5d-remaster-live-t3-voice-signal.md");
    expect(design).toContain("L-HIDE-SIGNAL");
    expect(design).toContain("ingestCarrierPlaintext");
    expect(design).toContain("verify:r5d");
    expect(design).toContain("stranger hitch Pass");
    expect(spec).toContain("obscur.voice.signal.v1");
  });

  it("wires host deliver + thread ingest without PWA feature imports", () => {
    const host = readText("apps/desktop-ui/src/voice/host-t3-voice-deliver.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const app = readText("apps/desktop-ui/src/App.tsx");
    const ports = readText("apps/desktop-ui/src/voice/ports.ts");
    expect(host).toContain("createHostT3VoiceDeliver");
    expect(host).toContain("sendPrivateTrustT3ViaHost");
    expect(host).not.toMatch(/from ["']@\/app\/features/);
    expect(home).toContain("ingestInboundVoiceSignalsFromMessages");
    expect(home).toContain("shouldHideVoiceSignalBody");
    expect(home).toContain("visibleThread");
    expect(app).toContain("createHostT3VoiceDeliver");
    expect(app).toContain("createDeliverVoiceSignalingPort");
    expect(ports).toContain("ingestCarrierPlaintext");
  });
});
