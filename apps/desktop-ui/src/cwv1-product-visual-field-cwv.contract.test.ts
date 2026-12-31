import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  CWV1_VISUAL_STAMP,
  CWV_GOOD_CLS,
  CWV_GOOD_INP_MS,
  CWV_GOOD_LCP_MS,
  evaluateCoreGood,
  rateCls,
  rateInp,
  rateLcp,
} from "./field-cwv";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("CWV1 field CWV · session collectors", () => {
  it("design + frontend spec lock field CWV · no CrUX invent · no MainShell", () => {
    const design = readText(
      "specs/backend/cwv1-product-visual-field-cwv-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-cwv1-product-visual-field-cwv.md");
    expect(design).toContain("field-cwv.ts");
    expect(design).toContain("verify:cwv1-visual");
    expect(design).toContain("≠ invent");
    expect(design).toContain("LCP");
    expect(design).toContain("INP");
    expect(design).toContain("CLS");
    expect(spec).toContain("startFieldCwvCollection");
    expect(spec).toContain("__obscurFieldCwv");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("thresholds match web.dev good floors · rating helpers", () => {
    expect(CWV1_VISUAL_STAMP).toBe("cwv1");
    expect(CWV_GOOD_LCP_MS).toBe(2500);
    expect(CWV_GOOD_INP_MS).toBe(200);
    expect(CWV_GOOD_CLS).toBe(0.1);
    expect(rateLcp(400)).toBe("good");
    expect(rateLcp(3000)).toBe("needs-improvement");
    expect(rateInp(50)).toBe("good");
    expect(rateCls(0)).toBe("good");
    expect(evaluateCoreGood({
      LCP: { name: "LCP", value: 400, rating: "good", atMs: 1 },
      INP: { name: "INP", value: 40, rating: "good", atMs: 2 },
      CLS: { name: "CLS", value: 0, rating: "good", atMs: 3 },
    })).toBe(true);
  });

  it("main boots collectors before render", () => {
    const main = readText("apps/desktop-ui/src/main.tsx");
    expect(main).toContain('from "./field-cwv"');
    expect(main).toContain("startFieldCwvCollection()");
    expect(main.indexOf("startFieldCwvCollection()")).toBeLessThan(
      main.indexOf("createRoot(root)"),
    );
  });

  it("MASTER cites field CWV thresholds · capture script exists", () => {
    const master = readText("design-system/MASTER.md");
    expect(master).toContain("Field CWV");
    expect(master).toContain("2500");
    expect(master).toContain("CWV1");
    expect(existsSync(join(REPO_ROOT, "scripts/cwv1-field-cwv-session-capture.mjs"))).toBe(true);
  });

  it("evidence JSON stamped · honesty · thresholds", () => {
    const path = "docs/handoffs/cwv1-field-cwv-session-latest.json";
    expect(existsSync(join(REPO_ROOT, path))).toBe(true);
    const evidence = JSON.parse(readText(path)) as {
      dataObscurVisual?: string;
      status?: string;
      thresholds?: { LCP?: number; INP?: number; CLS?: number };
      notes?: string;
      labComplement?: { source?: string };
    };
    expect(evidence.dataObscurVisual).toBe("cwv1");
    expect(["captured", "empty", "blocked", "instrumented"]).toContain(evidence.status);
    expect(evidence.thresholds?.LCP).toBe(2500);
    expect(evidence.thresholds?.INP).toBe(200);
    expect(evidence.thresholds?.CLS).toBe(0.1);
    expect(evidence.notes ?? "").toMatch(/≠ invent CrUX|≠ invent.*field Pass/i);
    expect(evidence.labComplement?.source ?? "").toContain("lh2-lighthouse-auth-baseline");
  });
});
