/**
 * SSK1 — Settings Identity-shaped panel skeleton.
 * Soft L3 invent false · Pass invent false · MainShell dump false · orbit busy retained.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { SETTINGS_PANEL_SKELETON_SSK1_STAMP } from "./settings-panel-skeleton-ssk1";

const HERE = dirname(fileURLToPath(import.meta.url));
/** `src/shell/` → repo root (four levels). */
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SSK1 Settings panel skeleton", () => {
  it("stamps ssk1 · ships Identity-shaped skeleton · no features dump", () => {
    expect(SETTINGS_PANEL_SKELETON_SSK1_STAMP).toBe("ssk1");
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/shell/RemasterLoadingSkeletons.tsx",
    ))).toBe(true);

    const skeletons = readText("apps/desktop-ui/src/shell/RemasterLoadingSkeletons.tsx");
    expect(skeletons).toContain("RemasterSettingsPanelSkeleton");
    expect(skeletons).toContain("remaster-settings-panel-skeleton");
    expect(skeletons).toContain("remaster-settings-panel-skeleton-pref-card");
    expect(skeletons).toContain("remaster-settings-panel-skeleton-toggle");
    expect(skeletons).toContain("remaster-settings-panel-skeleton-block");
    expect(skeletons).toContain("ssk1");
    expect(skeletons).toContain("obscur-skeleton-shimmer");
    expect(skeletons).not.toContain("remaster-settings-panel-skeleton-avatar");
    expect(skeletons).not.toMatch(/from ["']@\/app\/features/);
    expect(skeletons).not.toMatch(/from ["'][^"']*MainShell/);
  });

  it("wires Settings Suspense to Identity-shaped skeleton · keeps RemasterStageLoading busy", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("RemasterSettingsPanelSkeleton");
    expect(home).toContain("SettingsSuspenseFallback");
    expect(home).toContain('testId="settings-door-suspense"');
    expect(home).toContain("fallback={SettingsSuspenseFallback}");

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("RemasterStageLoading");
    expect(settings).toContain("settings-stage-loading");
  });

  it("pins SSK1 CSS · dual-theme pref card · no #fff bleach", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".remaster-settings-panel-skeleton");
    expect(css).toContain(".remaster-settings-panel-skeleton-pref-card");
    expect(css).toContain(".remaster-settings-panel-skeleton-toggle");
    expect(css).toContain(".remaster-settings-panel-skeleton-block");
    expect(css).toContain("SSK1");
    expect(css).not.toMatch(/\.remaster-settings-panel-skeleton[^{]*\{[^}]*background:\s*#fff/s);
    expect(css).toContain(".dark .remaster-settings-panel-skeleton-pref-card");
  });
});
