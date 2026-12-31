import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R477 remaster Message timestamp copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r477-remaster-message-timestamp-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r477-remaster-message-timestamp-copy.md");
    expect(design).toContain("message-timestamp-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/video usable invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("message-timestamp-copy");
  });

  it("wires message-timestamp-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx");
    expect(door).toContain("message-timestamp-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
