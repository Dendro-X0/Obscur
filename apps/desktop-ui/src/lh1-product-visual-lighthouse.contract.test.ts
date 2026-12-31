import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("LH1 product visual Lighthouse foundation", () => {
  it("design + frontend spec lock code-split · meta · no MainShell · no 100 invent", () => {
    const design = readText("specs/backend/lh1-product-visual-lighthouse-design-2026-11.md");
    const spec = readText("docs/frontend-spec-lh1-product-visual-lighthouse.md");
    expect(design).toContain("React.lazy");
    expect(design).toContain("PrivateTrustHome");
    expect(design).toContain("≠ invent Pass");
    expect(design).toContain("verify:lh1-visual");
    expect(spec).toContain("manualChunks");
    expect(spec).toContain("meta description");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("HTML shell carries description · color-scheme · theme-color", () => {
    const html = readText("apps/desktop-ui/index.html");
    expect(html).toContain('name="description"');
    expect(html).toContain('name="color-scheme"');
    expect(html).toContain('name="theme-color"');
    expect(html).toContain("<title>Obscur</title>");
  });

  it("App lazy-loads PrivateTrustHome · Suspense fallback marked lh1", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("lazy(");
    expect(app).toContain("PrivateTrustHome");
    expect(app).toContain("Suspense");
    expect(app).toContain("RemasterStageLoading");
    expect(app).toContain('visual="lh1"');
    expect(app).toContain('import("./private-trust/PrivateTrustHome")');
    expect(app).not.toMatch(/from ["']@\/app\/features/);
  });

  it("PrivateTrustHome lazy-loads heavy doors", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain('import("../settings/SettingsDoor")');
    expect(home).toContain('import("../storage/StorageDoor")');
    expect(home).toContain('import("../network/NetworkDoor")');
    expect(home).toContain('import("../search/MessageSearchPanel")');
    expect(home).toContain("DoorSuspenseFallback");
    expect(home).toContain("RemasterDoorPanelSkeleton");
    expect(home).toContain("product-door-suspense");
  });

  it("vite manualChunks split react + ui-kit", () => {
    const vite = readText("apps/desktop-ui/vite.config.ts");
    expect(vite).toContain("manualChunks");
    expect(vite).toContain("react-vendor");
    expect(vite).toContain("ui-kit");
  });

  it("lighthouse evidence artifact exists (scores reported · ≠ invent Pass)", () => {
    const evidencePath = "docs/handoffs/lh1-lighthouse-auth-baseline-latest.json";
    expect(existsSync(join(REPO_ROOT, evidencePath))).toBe(true);
    const evidence = JSON.parse(readText(evidencePath)) as {
      scores?: Record<string, number | null>;
      authEntryJsKb?: number;
      notes?: string;
    };
    expect(evidence.scores || evidence.authEntryJsKb).toBeTruthy();
  });
});
