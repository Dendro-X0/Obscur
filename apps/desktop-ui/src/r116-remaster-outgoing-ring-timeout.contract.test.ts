import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R116 remaster outgoing ring timeout", () => {
  it("pins design · Soft L3 hung-dial invent not claimed", () => {
    const design = readText(
      "specs/backend/r116-remaster-outgoing-ring-timeout-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r116-remaster-outgoing-ring-timeout.md");
    expect(design).toContain("ringTimeoutMs");
    expect(design).toContain("Soft L3 hung-dial invent");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 hung-dial invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("ringTimeoutMs");
  });

  it("wires ring timeout on lab and webrtc without MainShell", () => {
    const lab = readText("apps/desktop-ui/src/voice/lab-voice-ports.ts");
    const webrtc = readText("apps/desktop-ui/src/voice/webrtc-voice-ports.ts");
    expect(lab).toContain("ringTimeoutMs");
    expect(lab).toContain("scheduleRingTimeout");
    expect(webrtc).toContain("ringTimeoutMs");
    expect(webrtc).toContain("scheduleRingTimeout");
    expect(lab).not.toContain("@/app/features");
    expect(webrtc).not.toContain("@/app/features");
  });
});
