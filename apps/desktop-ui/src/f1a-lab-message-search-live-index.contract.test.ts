import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("F1a lab message-search live index", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/f1a-lab-message-search-live-index-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-f1a-lab-message-search-live-index.md");
    expect(design).toContain("indexDmThreadIntoLabSearch");
    expect(design).toContain("indexGroupThreadIntoLabSearch");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("tryIndexLabSearchDocuments");
    expect(spec).toContain("chats-message-search");
  });

  it("wires chats + Groups live index without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/search/lab-message-search-live-index.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const groups = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(helper).toContain("indexDmThreadIntoLabSearch");
    expect(helper).toContain("indexGroupThreadIntoLabSearch");
    expect(home).toContain("indexDmThreadIntoLabSearch");
    expect(home).toContain("props.messageSearchPorts");
    expect(groups).toContain("indexGroupThreadIntoLabSearch");
    expect(groups).toContain("props.messageSearchPorts");
    expect(home).not.toContain("@/app/features");
    expect(groups).not.toContain("@/app/features");
  });
});
