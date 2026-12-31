import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("PHASE-SOCIAL-SANDBOX Stage 0 · specs ACK", () => {
  it("charter + external gate + Stage-0 ACK lock specs-first · ≠ impl", () => {
    const charter = readText("specs/backend/phase-social-sandbox-charter-2026-11.md");
    const gate = readText(
      "specs/backend/phase-social-sandbox-external-knowledge-gate-2026-11.md",
    );
    const ack = readText("specs/backend/phase-social-sandbox-stage0-ack-2026-11.md");
    expect(charter).toContain("L-SPEC-FIRST");
    expect(charter).toContain("L-NO-AV");
    expect(charter).toContain("verify:s1-dm");
    expect(gate).toContain("viable-with-constraints");
    expect(gate).toContain("RFC 9420");
    expect(ack).toContain("Stage-0 ACK");
    expect(ack).toContain("Implement S1");
    expect(ack).toContain("≠ product Pass");
  });

  it("S1–S5 may advance · Non-claims retained · no invent Pass from Stage-0 alone", () => {
    const stages = [
      "specs/backend/s1-dm-complete-design-2026-11.md",
      "specs/backend/s2-contacts-trust-lifecycle-design-2026-11.md",
      "specs/backend/s3-groups-community-design-2026-11.md",
      "specs/backend/s4-management-permissions-design-2026-11.md",
      "specs/backend/s5-sandbox-product-depth-design-2026-11.md",
    ] as const;
    for (const path of stages) {
      const text = readText(path);
      expect(text).toMatch(/Active \(design\)|Landed \(L1\)|Active=false/);
      expect(text).toContain("Non-claims");
    }
  });

  it("package verify:s0-social-sandbox wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:s0-social-sandbox\"");
    expect(uiPkg).toContain("phase-social-sandbox-stage0.contract.test.ts");
  });
});
