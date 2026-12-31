import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("RemasterStageLoading · universal centered loading mark", () => {
  it("component · centered mark · reduced-motion · no passphrase invent", () => {
    const component = readText("apps/desktop-ui/src/shell/RemasterStageLoading.tsx");
    expect(component).toContain("remaster-stage-loading");
    expect(component).toContain("remaster-stage-loading-mark");
    expect(component).toContain('role="status"');
    expect(component).toContain("aria-busy");
    expect(component).not.toMatch(/passphrase|Tor Verified/i);
    expect(component).toContain("Pass invent false");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".remaster-stage-loading");
    expect(css).toContain("remaster-stage-spin");
    expect(css).toContain("remaster-stage-pulse");
    expect(css).toMatch(/prefers-reduced-motion: reduce[\s\S]*?\.remaster-stage-loading-orbit/);
    expect(css).toContain("place-items: center");
    expect(css).toContain("place-content: center");
    expect(css).not.toMatch(
      /\.product-door-suspense[\s\S]{0,120}?display:\s*contents/,
    );
  });

  it("wired through App shell + PrivateTrustHome door/panel suspense", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("RemasterStageLoading");
    expect(app).toContain("private-trust-home-suspense");
    expect(app).not.toContain("Loading…");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("RemasterDoorPanelSkeleton");
    expect(home).toContain("RemasterPanelSuspenseSkeleton");
    expect(home).toContain("product-door-suspense");
    expect(home).toContain("pth-panel-suspense");
    expect(home).not.toContain("Loading door…");
  });
});
