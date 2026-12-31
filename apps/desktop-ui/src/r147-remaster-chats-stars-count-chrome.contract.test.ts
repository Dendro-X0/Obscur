import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R147 remaster chats stars count chrome", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud stars invent not claimed", () => {
    const design = readText(
      "specs/backend/r147-remaster-chats-stars-count-chrome-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r147-remaster-chats-stars-count-chrome.md");
    expect(design).toContain("chats-stars-count");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-stars-count");
  });

  it("wires stars count without MainShell dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("chats-stars-count");
    expect(home).toContain("starredIds.length");
    expect(home).not.toContain("@/app/features");
  });
});
