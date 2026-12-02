import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("A2 trust/settings Soft L3 lab panel depth · BATCH A · ≠ Soft L3 invent", () => {
  it("design + frontend spec", () => {
    const design = "specs/backend/a2-trust-settings-lab-panel-depth-design-2026-12.md";
    const spec = "docs/frontend-spec-a2-trust-settings-lab-panel-depth.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toMatch(/BATCH A/);
    expect(readText(design)).toContain("data-lab-soak-panel");
    expect(readText(spec)).toContain("soft-l3-fixed-readiness");
    expect(readText(spec)).toContain("soft-l3-exclusive-panel");
  });

  it("marks Soft L3 readiness + exclusive as lab soak panels", () => {
    const fixed = readText("apps/desktop-ui/src/trust/SoftL3FixedReadinessPanel.tsx");
    const contact = readText("apps/desktop-ui/src/trust/SoftL3ContactReadinessPanel.tsx");
    const exclusive = readText("apps/desktop-ui/src/trust/SoftL3ExclusivePanel.tsx");
    expect(fixed).toContain('data-lab-soak-panel="true"');
    expect(contact).toContain('data-lab-soak-panel="true"');
    expect(exclusive).toContain('data-lab-soak-panel="true"');
    expect(fixed).toContain('data-testid="soft-l3-fixed-readiness"');
    expect(contact).toContain('data-testid="soft-l3-contact-readiness"');
    expect(exclusive).toContain('data-testid="soft-l3-exclusive-panel"');
  });

  it("U4 CSS rule retained · DemoFace lab-soak (HFR1) · Trust CRM stays", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain('[data-demo-face="true"] [data-lab-soak-panel="true"]');
    expect(readText("apps/desktop-ui/src/shell/DemoFaceHonestyPanel.tsx")).toContain(
      'data-lab-soak-panel="true"',
    );
    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(trust).toContain("SoftL3FixedReadinessPanel");
    expect(trust).toContain("trust-door");
    expect(trust).not.toMatch(/from ["']@\/app\/features/);
  });

  it("verify wired", () => {
    expect(readText("package.json")).toContain("\"verify:a2-trust-settings-lab-panel\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "a2-trust-settings-lab-panel.contract.test.ts",
    );
  });
});
