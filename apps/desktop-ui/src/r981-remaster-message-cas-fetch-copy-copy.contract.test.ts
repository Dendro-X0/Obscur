import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R981 remaster Message cas fetch copy copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText("specs/backend/r981-remaster-message-cas-fetch-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r981-remaster-message-cas-fetch-copy-copy.md");
    expect(design).toContain("message-cas-fetch-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("message-cas-fetch-copy-copy");
  });

  it("wires message-cas-fetch-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx");
    expect(door).toContain("message-cas-fetch-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
