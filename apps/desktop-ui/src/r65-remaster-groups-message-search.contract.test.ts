import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R65 remaster Groups message search", () => {
  it("pins design · Soft L3 / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r65-remaster-groups-message-search-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r65-remaster-groups-message-search.md");
    expect(design).toContain("MessageSearchPanel");
    expect(design).toContain("createGroupPreferringMessageSearchPorts");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-message-search");
  });

  it("wires GroupsDoor search without MainShell dump", () => {
    const wrapper = readText("apps/desktop-ui/src/groups/group-message-search-ports.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(wrapper).toContain("createGroupPreferringMessageSearchPorts");
    expect(wrapper).toContain("≠ Soft L3 invent");
    expect(door).toContain("MessageSearchPanel");
    expect(door).toContain("groups");
    expect(door).toContain("onOpenGroupSearchHit");
    expect(home).toContain("messageSearchPorts={props.messageSearchPorts}");
    expect(home).toContain("pendingOpenGroupId");
    expect(door).not.toContain("@/app/features");
    expect(home).not.toContain("@/app/features");
  });
});
