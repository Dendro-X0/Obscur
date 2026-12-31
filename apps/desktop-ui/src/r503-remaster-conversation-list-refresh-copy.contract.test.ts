import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R503 remaster Conversation list refresh copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r503-remaster-conversation-list-refresh-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r503-remaster-conversation-list-refresh-copy.md");
    expect(design).toContain("conversation-list-refresh-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("conversation-list-refresh-copy");
  });

  it("wires conversation-list-refresh-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(door).toContain("conversation-list-refresh-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
