import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1031 remaster Conversation row copy", () => {
  it("pins design · Soft L3 invent not claimed · Tor Verified invent not claimed", () => {
    const design = readText("specs/backend/r1031-remaster-conversation-row-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1031-remaster-conversation-row-copy.md");
    expect(design).toContain("conversation-row-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("conversation-row-copy");
  });

  it("wires conversation-row-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/chrome/ConversationRowView.tsx");
    expect(door).toContain("conversation-row-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
