import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runGroupsMultipartyPeerVisibilitySoak } from "./groups/groups-multiparty-peer-visibility";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5p Groups multiparty peer-visibility contract", () => {
  it("design locks Groups CTA · Pass not claimed", () => {
    const design = readText("specs/backend/r5p-groups-multiparty-peer-visibility-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r5p-groups-multiparty-peer-visibility.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r5p");
    expect(design).toContain("multipartySyncClaimable false");
    expect(design).toContain("proveGroupsMultipartyPeerVisibility");
    expect(design).not.toMatch(/multiparty sync Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-prove-multiparty-peer-visibility");
    expect(recovery).toContain("R5p");
  });

  it("GroupsDoor CTA + helper without PWA feature imports", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const helper = readText("apps/desktop-ui/src/groups/groups-multiparty-peer-visibility.ts");
    expect(helper).toContain("proveGroupsMultipartyPeerVisibility");
    expect(helper).toContain("multipartySyncClaimable: false");
    expect(door).toContain("proveGroupsMultipartyPeerVisibility");
    expect(door).toContain('data-testid="groups-prove-multiparty-peer-visibility"');
    expect(door).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips multipartySyncClaimable", async () => {
    const result = await runGroupsMultipartyPeerVisibilitySoak();
    expect(result.ok).toBe(true);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
