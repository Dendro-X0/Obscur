import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("operator tagged-build cold-run · ≠ Pass invent", () => {
  it("design + frontend spec + soak script", () => {
    const design = "specs/backend/operator-tagged-build-cold-run-design-2026-12.md";
    const spec = "docs/frontend-spec-operator-tagged-build-cold-run.md";
    const script = "scripts/operator-tagged-build-cold-run.mjs";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, script))).toBe(true);
    expect(readText(design)).toContain("v2.0.0-beta.12");
    expect(readText(design)).toContain("≠ invent");
    expect(readText(spec)).toContain("operatorColdRunPass=false");
    expect(readText(script)).toContain("ff122f936f257acc7d531ae585db70040e19ac26d67fd33f20cd5abda11285b1");
    expect(readText(script)).toContain("WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS");
    expect(readText(script)).toContain("operatorColdRunPass: false");
    expect(readText(script)).toContain("HFR1–HFR5 face on v2.0.0-beta.12 NSIS");
    const report = "docs/handoffs/operator-tagged-build-cold-run-latest.md";
    expect(existsSync(join(REPO_ROOT, report))).toBe(true);
    expect(readText(report)).toContain("operatorColdRunPass: **false**");
    expect(readText(report)).toMatch(/Landed|Partial|Blocked/);
  });

  it("pre-demo validation + HFR5 kit retained", () => {
    const pre = readText(
      "docs/assets/demo/human-first-remaster-2026-12/pre-demo-validation.md",
    );
    expect(pre).toContain("operator tagged-build");
    expect(pre).toContain("≠ invent");
    expect(existsSync(join(
      REPO_ROOT,
      "docs/assets/demo/human-first-remaster-2026-12/README.md",
    ))).toBe(true);
  });

  it("verify wired · release notes SHA lock", () => {
    expect(readText("package.json")).toContain("\"verify:operator-tagged-build-cold-run\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "operator-tagged-build-cold-run.contract.test.ts",
    );
    const release = readText("docs/releases/v2.0.0-beta.12-release.md");
    expect(release).toMatch(/FF122F936F257ACC7D531AE585DB70040E19AC26D67FD33F20CD5ABDA11285B1/i);
  });
});
