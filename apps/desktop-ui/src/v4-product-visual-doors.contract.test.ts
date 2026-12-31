import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("V4 product visual settings/network/search/media doors", () => {
  it("design + frontend spec lock tipped doors · no MainShell", () => {
    const design = readText("specs/backend/v4-product-visual-doors-design-2026-11.md");
    const spec = readText("docs/frontend-spec-v4-product-visual-doors.md");
    expect(design).toContain("SettingsDoor");
    expect(design).toContain("MessageSearchPanel");
    expect(design).toContain("StorageDoor");
    expect(design).toContain("TorPreferencePanel");
    expect(design).toContain("_cue_retired_v4");
    expect(design).toContain("motion system (V5)");
    expect(spec).toContain("product-door-surface");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Settings nav + door + layout carry v4 · no Copy clusters", () => {
    const nav = readText("apps/desktop-ui/src/settings/SettingsSectionNav.tsx");
    const navSurface = readText("apps/desktop-ui/src/donor/SettingsSectionNavSurface.tsx");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const layout = readText("apps/desktop-ui/src/donor/SettingsDoorLayout.tsx");
    expect(nav).toContain('data-obscur-visual="v4"');
    expect(nav).toContain("SettingsSectionNavSurface");
    expect(navSurface).toContain("settings-section-tab-");
    expect(nav).not.toContain("copyMessagePlaintext");
    expect(nav).not.toContain("settings-section-filter-label-copy");
    // S4 superseded SettingsDoor stamp v4 → s4 · surface + no Copy theater retained
    expect(door).toMatch(/data-obscur-visual=\{S4_VISUAL_STAMP\}|data-obscur-visual="(v4|s4)"/);
    expect(door).toContain("product-door-surface");
    expect(door).not.toContain("copyMessagePlaintext");
    expect(door).not.toContain("settings-door-copy");
    expect(layout).toContain('data-obscur-visual="v4"');
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Search / Storage / Tor tipped faces", () => {
    const search = readText("apps/desktop-ui/src/search/MessageSearchPanel.tsx");
    const storage = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    const tor = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    expect(search).toContain('data-obscur-visual="v4"');
    expect(search).toContain("MessageSearchHitsList");
    expect(search).not.toContain("copyMessagePlaintext");
    expect(search).not.toContain("message-search-title-copy");
    expect(storage).toContain('data-obscur-visual="v4"');
    expect(storage).toContain("product-door-surface");
    expect(storage).not.toContain("copyMessagePlaintext");
    expect(storage).not.toContain("storage-door-copy");
    expect(tor).toMatch(/data-obscur-visual="(v4|rf3)"/);
    expect(tor).toContain("product-door-surface");
    expect(tor).not.toContain("tor-honesty-badge-copy");
    // Intentional Moat/PT guide step copy helpers retained.
    expect(tor).toContain("formatMoatGuideStepsPlaintext");
  });

  it("CSS product-door-surface + settings layout at 768", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".product-door-surface");
    expect(css).toContain("@media (min-width: 768px)");
    expect(css).toContain(".settings-section-nav");
  });

  it("cue pins quarantined", () => {
    const readme = readText("apps/desktop-ui/src/_cue_retired_v4/README.md");
    const vitest = readText("apps/desktop-ui/vitest.config.ts");
    expect(readme).toContain("V4");
    expect(vitest).toContain("_cue_retired_v4");
  });
});
