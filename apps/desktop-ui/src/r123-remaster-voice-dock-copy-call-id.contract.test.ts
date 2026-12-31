import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R123 remaster VoiceDock copy call id", () => {
  it("pins design · Soft L3 / conference / cross-device clipboard invent not claimed", () => {
    const design = readText(
      "specs/backend/r123-remaster-voice-dock-copy-call-id-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r123-remaster-voice-dock-copy-call-id.md");
    expect(design).toContain("voice-dock-copy-call-id");
    expect(design).toContain("not claimed");
    expect(spec).toContain("voice-dock-copy-call-id");
  });

  it("wires dock copy without MainShell dump", () => {
    const dock = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    expect(dock).toContain("voice-dock-copy-call-id");
    expect(dock).toContain("copyMessagePlaintext");
    expect(dock).toContain("status.callId");
    expect(dock).not.toContain("@/app/features");
  });
});
