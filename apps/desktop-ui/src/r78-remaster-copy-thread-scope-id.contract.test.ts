import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R78 remaster copy thread / room scope id", () => {
  it("pins design · Soft L3 / Continuity / peer share invent not claimed", () => {
    const design = readText(
      "specs/backend/r78-remaster-copy-thread-scope-id-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r78-remaster-copy-thread-scope-id.md");
    expect(design).toContain("chats-copy-scope-id");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-copy-scope-id");
  });

  it("wires copy-id controls without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(home).toContain("chats-copy-scope-id");
    expect(home).toContain("onCopyScopeId");
    expect(door).toContain("groups-copy-scope-id");
    expect(door).toContain("copyMessagePlaintext");
    expect(home).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
