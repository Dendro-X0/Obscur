import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("PTH1 PrivateTrustHome chunk shrink", () => {
  it("design + frontend spec lock shrink · no MainShell", () => {
    const design = readText("specs/backend/pth1-product-visual-pth-chunk-design-2026-11.md");
    const spec = readText("docs/frontend-spec-pth1-product-visual-pth-chunk.md");
    expect(design).toContain("PrivateTrustHome");
    expect(design).toContain("VoiceDock");
    expect(design).toContain("QuarantinePanel");
    expect(design).toContain("verify:pth1-visual");
    expect(spec).toContain("lazy");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("PrivateTrustHome avoids chrome barrel · lazy voice/quarantine · product strip", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain('from "./chrome/product-shell"');
    expect(home).not.toMatch(/from ["']\.\/chrome["']/);
    expect(home).toContain('import("../voice/VoiceDock")');
    expect(home).toContain('import("../quarantine/QuarantinePanel")');
    expect(home).toContain("ProductStatusStrip");
    expect(home).toContain('data-obscur-visual="pth1"');
    expect(home).not.toContain("ShowArchivedListCueView");
    expect(home).not.toContain("ListSortModeCueView");
    expect(home).not.toContain("Copy-copy");
  });

  it("product-shell exists · slim exports", () => {
    const shell = readText("apps/desktop-ui/src/private-trust/chrome/product-shell.ts");
    expect(shell).toContain("ComposerView");
    expect(shell).toContain("MessengerShellLayout");
    expect(shell).toContain("ProductStatusStrip");
    expect(shell).not.toContain("CueView");
  });

  it("evidence records shrink below prior 2.4MB", () => {
    const path = "docs/handoffs/pth1-chunk-baseline-latest.json";
    expect(existsSync(join(REPO_ROOT, path))).toBe(true);
    const evidence = JSON.parse(readText(path)) as {
      after?: { privateTrustHomeJsKb?: number };
      before?: { privateTrustHomeJsKb?: number };
    };
    expect(evidence.before?.privateTrustHomeJsKb ?? 0).toBeGreaterThan(2000);
    expect(evidence.after?.privateTrustHomeJsKb ?? 9999).toBeLessThan(1200);
  });
});
