import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R458 remaster Message attachment chip copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r458-remaster-message-attachment-chip-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r458-remaster-message-attachment-chip-copy.md");
    expect(design).toContain("message-attachment-chip-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/video usable invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("message-attachment-chip-copy");
  });

  it("wires message-attachment-chip-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx");
    expect(door).toContain("message-attachment-chip-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
