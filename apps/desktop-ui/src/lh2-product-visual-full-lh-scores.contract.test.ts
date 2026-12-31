import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("LH2 product visual full Lighthouse scores", () => {
  it("design + frontend spec lock measure · no MainShell · no invent Pass", () => {
    const design = readText(
      "specs/backend/lh2-product-visual-full-lh-scores-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-lh2-product-visual-full-lh-scores.md");
    expect(design).toContain("verify:lh2-visual");
    expect(design).toContain("≠ invent");
    expect(design).toContain("lh2-boot-brand");
    expect(spec).toContain("lh2-lighthouse-auth-baseline-latest.json");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("HTML shell paints before module CSS · favicon · robots", () => {
    const html = readText("apps/desktop-ui/index.html");
    expect(html).toContain("lh2-boot-brand");
    expect(html).toContain('data-obscur-visual="lh2"');
    expect(html).toContain("background: #12101a");
    expect(html).toContain('rel="icon"');
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/public/robots.txt"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/public/favicon.ico"))).toBe(true);
  });

  it("auth enter animation avoids opacity:0 fill", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    const start = css.indexOf("@keyframes obscur-auth-enter");
    expect(start).toBeGreaterThan(-1);
    const block = css.slice(start, start + 220);
    expect(block).toContain("translateY");
    expect(block).not.toContain("opacity: 0");
  });

  it("evidence records measured category scores · runtimeError null", () => {
    const path = "docs/handoffs/lh2-lighthouse-auth-baseline-latest.json";
    expect(existsSync(join(REPO_ROOT, path))).toBe(true);
    const evidence = JSON.parse(readText(path)) as {
      runtimeError?: unknown;
      scores?: {
        performance?: number | null;
        accessibility?: number | null;
        bestPractices?: number | null;
        seo?: number | null;
      };
      notes?: string;
    };
    expect(evidence.runtimeError).toBeNull();
    expect(evidence.scores?.performance ?? 0).toBeGreaterThanOrEqual(90);
    expect(evidence.scores?.accessibility ?? 0).toBeGreaterThanOrEqual(90);
    expect(evidence.scores?.bestPractices ?? 0).toBeGreaterThanOrEqual(90);
    expect(evidence.scores?.seo ?? 0).toBeGreaterThanOrEqual(90);
    expect(evidence.notes ?? "").toMatch(/≠ invent Pass|≠ CWV field Pass/);
  });
});
