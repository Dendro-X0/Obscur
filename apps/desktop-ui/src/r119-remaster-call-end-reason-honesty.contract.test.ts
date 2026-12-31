import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R119 remaster call end reason honesty", () => {
  it("pins design · Soft L3 hung-dial invent not claimed", () => {
    const design = readText(
      "specs/backend/r119-remaster-call-end-reason-honesty-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r119-remaster-call-end-reason-honesty.md");
    expect(design).toContain("endReason");
    expect(design).toContain("ring_timeout");
    expect(design).toContain("Soft L3 hung-dial invent");
    expect(design).toContain("not claimed");
    expect(spec).toContain("voice-dock-end-reason");
  });

  it("wires endReason without MainShell dump", () => {
    const ports = readText("apps/desktop-ui/src/voice/ports.ts");
    const helper = readText("apps/desktop-ui/src/voice/voice-call-end-reason.ts");
    const dock = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    const lab = readText("apps/desktop-ui/src/voice/lab-voice-ports.ts");
    expect(ports).toContain("endReason");
    expect(helper).toContain("voiceCallEndReasonHonesty");
    expect(dock).toContain("voice-dock-end-reason");
    expect(lab).toContain("ring_timeout");
    expect(lab).toContain("user_ended");
    expect(dock).not.toContain("@/app/features");
  });
});
