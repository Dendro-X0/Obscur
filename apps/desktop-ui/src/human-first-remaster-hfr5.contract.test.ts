import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  evaluateHumanFirstDemoKit,
  HUMAN_FIRST_DEMO_KIT_DOCS,
  HUMAN_FIRST_DEMO_KIT_VERSION,
  HUMAN_FIRST_HFR_VERIFY_LADDER,
} from "./shell/human-first-demo-kit";
import { evaluateRemasterDemoFace } from "./shell/remaster-demo-face";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR5 · demo-kit refresh · ≠ Pass invent", () => {
  it("design + frontend spec + kit shelf", () => {
    const design = "specs/backend/human-first-remaster-hfr5-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr5.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("HFR5");
    expect(readText(design)).toContain("≠ invent");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr5");
    for (const doc of HUMAN_FIRST_DEMO_KIT_DOCS) {
      expect(existsSync(join(REPO_ROOT, doc))).toBe(true);
      expect(readText(doc)).toMatch(/HFR5|human-first|remaster/i);
      expect(readText(doc)).toMatch(/≠|Do not|not claimed|Pass invent/i);
    }
  });

  it("catalog · Pass flags false · tagged-build owed", () => {
    expect(HUMAN_FIRST_DEMO_KIT_VERSION).toBe("hfr5");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr5");
    const kit = evaluateHumanFirstDemoKit({ demoFaceDefaultOn: true });
    expect(kit.version).toBe("hfr5");
    expect(kit.demoFaceDefaultOn).toBe(true);
    expect(kit.operatorTaggedBuildValidateOwed).toBe(true);
    expect(kit.packagedDemoClaimable).toBe(false);
    expect(kit.operatorColdRunPass).toBe(false);
    expect(kit.honesty).toContain("Pass invent false");
    expect(kit.nonClaims).toContain("Tor Moat / TB parity invent");
    expect(kit.nonClaims).toContain("MainShell product face");
  });

  it("App stamp · demo-face honesty human · DemoFace soak retained", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain('data-hfr-demo-kit="hfr5"');
    expect(app).not.toMatch(/from ["']@\/app\/features/);
    expect(app).not.toContain("MainShell");
    const face = readText("apps/desktop-ui/src/shell/remaster-demo-face.ts");
    expect(face).toContain("everyday product face");
    expect(face).toContain("Tor/DHT unsupported");
    const state = evaluateRemasterDemoFace();
    expect(state.demoFace).toBe(true);
    expect(state.honesty).toContain("everyday product face");
    const panel = readText("apps/desktop-ui/src/shell/DemoFaceHonestyPanel.tsx");
    expect(panel).toContain('data-lab-soak-panel="true"');
  });

  it("verify wired · CURRENT / v2 companion point at remaster kit", () => {
    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr5\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr5.contract.test.ts",
    );
    expect(readText("docs/CURRENT.md")).toContain("human-first-remaster-2026-12");
    expect(readText("docs/assets/demo/v2.0.0/README.md")).toContain(
      "human-first-remaster-2026-12",
    );
  });
});
