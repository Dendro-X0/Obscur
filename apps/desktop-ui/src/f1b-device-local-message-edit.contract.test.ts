import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("F1b device-local message edit", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/f1b-device-local-message-edit-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-f1b-device-local-message-edit.md");
    expect(design).toContain("editLocalMessage");
    expect(design).toContain("local-message-edits");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/edit sync\s*\*\*Pass\*\*/);
    expect(spec).toContain("message-edit-local");
    expect(spec).toContain("composer-editing-cue");
  });

  it("wires lab · native · Home · bubble without MainShell", () => {
    const lab = readText("apps/desktop-ui/src/private-trust/lab-private-trust-ports.ts");
    const native = readText("apps/desktop-ui/src/private-trust/native-private-trust-ports.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const surface = readText("apps/desktop-ui/src/donor/MessageBubbleSurface.tsx");
    const store = readText("apps/desktop-ui/src/private-trust/local-message-edits.ts");
    expect(lab).toContain("editLocalMessage");
    expect(native).toContain("editLocalMessage");
    expect(home).toContain("editLocalMessage");
    expect(home).toContain("editingMessageId");
    expect(home).toContain("applyLocalMessageEdits");
    expect(surface).toContain("message-edit-local");
    expect(store).toContain("writeLocalMessageEdit");
    expect(home).not.toContain("@/app/features");
  });
});
