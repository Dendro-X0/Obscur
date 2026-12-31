import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R19 Soft L3 Fixed readiness ↔ mesh soak artifact", () => {
  it("pins design + frontend spec · Soft L3 Fixed not claimed", () => {
    const design = readText("specs/backend/r19-soft-l3-fixed-readiness-mesh-artifact-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r19-soft-l3-fixed-readiness-mesh-artifact.md");
    expect(design).toContain("verify:r19");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("not** claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("data-marketing-claimable");
    expect(spec).toContain("__OBSCUR_SOFT_L3_MESH_L2__");
  });

  it("wires readiness from mesh artifact · panel honesty · no PWA dump", () => {
    const readiness = readText("apps/desktop-ui/src/trust/soft-l3-fixed-readiness.ts");
    const panel = readText("apps/desktop-ui/src/trust/SoftL3FixedReadinessPanel.tsx");
    const win = readText("apps/desktop-ui/src/trust/soft-l3-mesh-l2-window.ts");
    const probe = readText("scripts/lib/r17-soft-l3-mesh-leave-demote-cdp.mjs");
    expect(readiness).toContain("remasterSoftL3FixedReadinessInputFromMeshArtifact");
    expect(readiness).toContain("softL3DualDeviceMeshL2Met");
    expect(panel).toContain("data-marketing-claimable");
    expect(panel).toContain("readSoftL3MeshL2ArtifactFromWindow");
    expect(panel).toContain("softL3FixedMarketingClaimable");
    expect(panel).not.toContain("@/app/features");
    expect(win).toContain("SOFT_L3_MESH_L2_WINDOW_KEY");
    expect(probe).toContain("__OBSCUR_SOFT_L3_MESH_L2__");
    expect(probe).toContain("softL3FixedClaimable: false");
  });
});
