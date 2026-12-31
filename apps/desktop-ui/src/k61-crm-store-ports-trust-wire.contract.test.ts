/**
 * K61 / #2124 — L-BATCH: CrmStorePorts + native Trust via CrmStore.
 * Soft L3 invent not claimed · Soft L3 contact Pass not claimed · Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K61 CrmStorePorts + Trust wire", () => {
  it("pins design · L-BATCH · CrmStore · native Trust via crmStore", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k61-crm-store-ports-trust-wire-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K61");
    expect(design).toContain("CrmStorePorts");
    expect(design).toContain("relationship_edge");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 contact Pass\s*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/trust/crm-store-ports.ts"),
      "utf8",
    );
    expect(ports).toContain("CrmStorePorts");
    expect(ports).toContain("listEdges");
    expect(ports).toContain("upsertEdge");

    const nativeCrm = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/trust/native-crm-store-ports.ts"),
      "utf8",
    );
    expect(nativeCrm).toContain("buildPrivateTrustListRelationshipEdgesRequest");
    expect(nativeCrm).toContain("buildPrivateTrustUpsertRelationshipEdgeRequest");
    expect(nativeCrm).not.toContain("@/app/features");

    const nativeTrust = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/trust/native-trust-ports.ts"),
      "utf8",
    );
    expect(nativeTrust).toContain("createNativeCrmStorePorts");
    expect(nativeTrust).toContain("crmStore.listEdges");
    expect(nativeTrust).toContain("crmStore.upsertEdge");
    expect(nativeTrust).not.toContain("listRelationshipEdges");
    expect(nativeTrust).not.toContain("upsertRelationshipEdge");
    expect(nativeTrust).not.toContain("@/app/features");
  });
});
