import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R42 remaster Soft L3 contact readiness", () => {
  it("pins design · Soft L3 invent / PWA Requests invent not claimed", () => {
    const design = readText(
      "specs/backend/r42-remaster-soft-l3-contact-readiness-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r42-remaster-soft-l3-contact-readiness.md");
    expect(design).toContain("SoftL3ContactReadinessPanel");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/PWA Requests invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("soft-l3-contact-readiness-refresh");
  });

  it("wires contact readiness + refresh without PWA dump", () => {
    const panel = readText("apps/desktop-ui/src/trust/SoftL3ContactReadinessPanel.tsx");
    const readiness = readText("apps/desktop-ui/src/trust/soft-l3-contact-readiness.ts");
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const meshWindow = readText("apps/desktop-ui/src/trust/soft-l3-mesh-l2-window.ts");
    expect(panel).toContain("soft-l3-contact-readiness-refresh");
    expect(panel).toContain("Soft L3 invent not claimed");
    expect(panel).toContain("softL3ContactMarketingClaimable");
    expect(readiness).toContain("evaluateSoftL3ContactReadiness");
    expect(readiness).toContain("remasterSoftL3ContactReadinessInputFromMeshArtifact");
    expect(door).toContain("SoftL3ContactReadinessPanel");
    expect(meshWindow).toContain("softL3ContactDualDeviceL2Pass");
    expect(meshWindow).toContain("softL3ContactClaimable");
    expect(panel).not.toContain("@/app/features");
    expect(door).not.toContain("@/app/features");
  });
});
