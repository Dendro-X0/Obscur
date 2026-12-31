import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  BUDGET_AUTH_ENTRY_JS_KB,
  BUDGET_DIST_CSS_KB,
  BUDGET_LH_AUTH_CATEGORY_FLOOR,
  BUDGET_PRIVATE_TRUST_HOME_JS_KB,
  BUDGET_STYLES_SOURCE_KB,
  NATIVE_PERF_BUDGET_ROWS,
  NP1_VISUAL_STAMP,
  meetsFloorScore,
  withinCeilingKb,
} from "./native-perf-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("NP1 native-perf budgets · remaster L1 registry", () => {
  it("design + frontend spec lock budgets · no invent Pass · no MainShell", () => {
    const design = readText(
      "specs/backend/np1-product-visual-native-perf-budgets-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-np1-product-visual-native-perf-budgets.md");
    expect(design).toContain("native-perf-budgets.ts");
    expect(design).toContain("verify:np1-visual");
    expect(design).toContain("≠ invent");
    expect(design).toContain("privateTrustHomeJsKb");
    expect(spec).toContain("NP1_VISUAL_STAMP");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("registry exports stamp + ceilings with measured headroom", () => {
    expect(NP1_VISUAL_STAMP).toBe("np1");
    expect(BUDGET_AUTH_ENTRY_JS_KB).toBe(550);
    expect(BUDGET_PRIVATE_TRUST_HOME_JS_KB).toBe(200);
    expect(BUDGET_STYLES_SOURCE_KB).toBe(80);
    expect(BUDGET_DIST_CSS_KB).toBe(150);
    expect(BUDGET_LH_AUTH_CATEGORY_FLOOR).toBe(90);
    expect(NATIVE_PERF_BUDGET_ROWS.length).toBeGreaterThanOrEqual(8);
    expect(withinCeilingKb(461, BUDGET_AUTH_ENTRY_JS_KB)).toBe(true);
    expect(withinCeilingKb(102.8, BUDGET_PRIVATE_TRUST_HOME_JS_KB)).toBe(true);
    expect(meetsFloorScore(100, BUDGET_LH_AUTH_CATEGORY_FLOOR)).toBe(true);
  });

  it("evidence JSON matches registry · honesty notes", () => {
    const path = "docs/handoffs/np1-native-perf-budgets-latest.json";
    expect(existsSync(join(REPO_ROOT, path))).toBe(true);
    const evidence = JSON.parse(readText(path)) as {
      dataObscurVisual?: string;
      budgets?: ReadonlyArray<{
        id: string;
        kind: string;
        budget: number;
        measured: number;
      }>;
      notes?: string;
    };
    expect(evidence.dataObscurVisual).toBe("np1");
    expect(evidence.budgets?.length ?? 0).toBe(NATIVE_PERF_BUDGET_ROWS.length);
    for (const row of NATIVE_PERF_BUDGET_ROWS) {
      const hit = evidence.budgets?.find((b) => b.id === row.id);
      expect(hit?.budget).toBe(row.budget);
      expect(hit?.measured).toBe(row.measured);
      if (row.kind === "ceiling_kb") {
        expect(withinCeilingKb(hit!.measured, hit!.budget)).toBe(true);
      } else {
        expect(meetsFloorScore(hit!.measured, hit!.budget)).toBe(true);
      }
    }
    expect(evidence.notes ?? "").toMatch(/≠ invent native-perf/);
  });

  it("MASTER cites remaster budgets · styles source under ceiling", () => {
    const master = readText("design-system/MASTER.md");
    expect(master).toContain("native-perf-budgets");
    expect(master).toContain("NP1");
    expect(master).toContain("550");
    expect(master).toContain("200");
    const stylesBytes = statSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css")).size;
    const stylesKb = stylesBytes / 1024;
    expect(stylesKb).toBeLessThanOrEqual(BUDGET_STYLES_SOURCE_KB);
  });

  it("prior tip evidence still within NP1 ceilings / floors", () => {
    const lh1 = JSON.parse(readText("docs/handoffs/lh1-lighthouse-auth-baseline-latest.json")) as {
      authEntryJsKb?: number;
    };
    const cv1 = JSON.parse(readText("docs/handoffs/cv1-chunk-baseline-latest.json")) as {
      after?: { privateTrustHomeJsKb?: number };
    };
    const css1 = JSON.parse(readText("docs/handoffs/css1-styles-purge-baseline-latest.json")) as {
      after?: { bytes?: number };
      distCss?: { afterKb?: number };
    };
    const lh2 = JSON.parse(readText("docs/handoffs/lh2-lighthouse-auth-baseline-latest.json")) as {
      scores?: {
        performance?: number;
        accessibility?: number;
        bestPractices?: number;
        seo?: number;
      };
    };
    expect(withinCeilingKb(lh1.authEntryJsKb ?? 9999, BUDGET_AUTH_ENTRY_JS_KB)).toBe(true);
    expect(withinCeilingKb(
      cv1.after?.privateTrustHomeJsKb ?? 9999,
      BUDGET_PRIVATE_TRUST_HOME_JS_KB,
    )).toBe(true);
    expect(withinCeilingKb(
      ((css1.after?.bytes ?? 999_999) / 1024),
      BUDGET_STYLES_SOURCE_KB,
    )).toBe(true);
    expect(withinCeilingKb(css1.distCss?.afterKb ?? 9999, BUDGET_DIST_CSS_KB)).toBe(true);
    expect(meetsFloorScore(lh2.scores?.performance ?? 0, BUDGET_LH_AUTH_CATEGORY_FLOOR)).toBe(true);
    expect(meetsFloorScore(lh2.scores?.accessibility ?? 0, BUDGET_LH_AUTH_CATEGORY_FLOOR)).toBe(true);
    expect(meetsFloorScore(lh2.scores?.bestPractices ?? 0, BUDGET_LH_AUTH_CATEGORY_FLOOR)).toBe(true);
    expect(meetsFloorScore(lh2.scores?.seo ?? 0, BUDGET_LH_AUTH_CATEGORY_FLOOR)).toBe(true);
  });
});
