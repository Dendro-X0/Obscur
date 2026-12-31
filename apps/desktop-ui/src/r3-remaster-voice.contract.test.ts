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
 * R3 — remaster 1:1 voice · video usable not claimed.
 */
describe("R3 remaster voice", () => {
  it("pins R3 design and frontend spec", () => {
    const design = readText("specs/backend/r3-remaster-voice-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r3-remaster-voice.md");
    expect(design).toContain("L-VOICE-ONLY");
    expect(design).toContain("VoicePorts");
    expect(design).toContain("video usable");
    expect(design).not.toMatch(/video usable\s*\*\*Pass\*\*/);
    expect(spec).toContain("voice-call-start");
    expect(spec).toContain("voice-dock");
  });

  it("wires VoicePorts + dock without PWA feature imports", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    const app = readText("apps/desktop-ui/src/App.tsx");
    const dock = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    const lab = readText("apps/desktop-ui/src/voice/lab-voice-ports.ts");
    expect(home).toContain("voicePorts");
    expect(home + threadActions).toContain('data-testid="voice-call-start"');
    expect(home).toContain("VoiceDock");
    expect(home).not.toContain("@/app/features");
    expect(app).toContain("createLabVoicePorts");
    expect(app).toContain("resolveDesktopUiVoicePorts");
    expect(app).toContain("voicePorts={resolvedVoice.ports}");
    expect(dock).toContain('data-testid="voice-dock"');
    expect(dock).not.toContain("localVideoStream");
    expect(lab).toContain('transport: "lab"');
  });
});
