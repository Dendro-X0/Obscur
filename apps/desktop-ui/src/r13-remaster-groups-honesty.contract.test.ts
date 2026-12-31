import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R13 remaster Groups honesty", () => {
  it("pins design + frontend spec · Soft L3 Fixed not claimed", () => {
    const design = readText("specs/backend/r13-remaster-groups-honesty-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r13-remaster-groups-honesty.md");
    expect(design).toContain("verify:r13");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("not** claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("product-door-tab-network");
    expect(spec).toContain("groups-door");
  });

  it("wires Groups under Network without PWA features dump", () => {
    const groups = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const doors = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const network = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(groups).toContain("groups-door");
    expect(groups).toContain("Soft L3 Fixed not claimed");
    expect(groups).toContain("groups-open-trust");
    expect(groups).not.toContain("@/app/features");
    expect(doors).toContain('"network"');
    expect(doors).toContain('"network"');
    expect(home).toContain("network={doorNodes.network}");
    expect(home).toContain("NetworkDoor");
    expect(network).toContain("GroupsDoor");
    expect(home).not.toContain("@/app/features");
  });
});
