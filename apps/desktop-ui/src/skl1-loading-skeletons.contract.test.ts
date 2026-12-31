/**
 * SKL1 — remaster skeleton wait densify (T4).
 * Door/panel Suspense → skeleton surfaces · Soft L3 invent not claimed · Pass invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SKL1 loading skeletons densify", () => {
  it("ships door + panel skeleton faces with skl1 stamp", () => {
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/shell/RemasterLoadingSkeletons.tsx",
    ))).toBe(true);
    const skeletons = readText("apps/desktop-ui/src/shell/RemasterLoadingSkeletons.tsx");
    expect(skeletons).toContain("RemasterDoorPanelSkeleton");
    expect(skeletons).toContain("RemasterPanelSuspenseSkeleton");
    expect(skeletons).toContain("RemasterSettingsPanelSkeleton");
    expect(skeletons).toContain("RemasterChatListSkeleton");
    expect(skeletons).toContain("RemasterThreadSkeleton");
    expect(skeletons).toContain("RemasterVaultGridSkeleton");
    expect(skeletons).toContain("skl1");
    expect(skeletons).toContain("Soft L3 invent");
    expect(skeletons).not.toMatch(/from ["']@\/app\/features/);
  });

  it("wires PrivateTrustHome Suspense fallbacks to skeletons", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("RemasterDoorPanelSkeleton");
    expect(home).toContain("RemasterPanelSuspenseSkeleton");
    expect(home).toContain("RemasterSettingsPanelSkeleton");
    expect(home).toContain("DoorSuspenseFallback");
    expect(home).toContain("SettingsSuspenseFallback");
    expect(home).toContain("PthSuspenseFallback");
    expect(home).toContain('testId="product-door-suspense"');
    expect(home).toContain('testId="settings-door-suspense"');
    expect(home).toContain('testId="pth-panel-suspense"');
    expect(home).not.toMatch(/from ["']@\/app\/features/);
  });

  it("keeps dual-theme skeleton CSS · ui-kit semantic muted fill", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".remaster-door-panel-skeleton");
    expect(css).toContain(".remaster-panel-suspense-skeleton");
    expect(css).toContain(".remaster-settings-panel-skeleton");
    expect(css).toContain("obscur-skeleton-shimmer");
    expect(css).not.toMatch(/\.remaster-door-panel-skeleton\s*\{[^}]*background:\s*#fff/s);

    const kit = readText("packages/ui-kit/src/components/skeleton.tsx");
    expect(kit).toContain("bg-muted/70");
    expect(kit).not.toContain("bg-zinc-200/70");
  });
});
