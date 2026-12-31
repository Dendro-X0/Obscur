import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("V6 product visual leftover doors + a11y", () => {
  it("design + frontend spec lock leftover doors · a11y · no MainShell", () => {
    const design = readText("specs/backend/v6-product-visual-polish-design-2026-11.md");
    const spec = readText("docs/frontend-spec-v6-product-visual-polish.md");
    expect(design).toContain("TrustDoor");
    expect(design).toContain("GroupsDoor");
    expect(design).toContain("ContinuityDoor");
    expect(design).toContain("PrivateHomeSessionDoor");
    expect(design).toContain("_cue_retired_v6");
    expect(design).toContain("focus-visible");
    expect(spec).toContain("aria-controls");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("leftover doors marked v6 · product-door-surface · no Copy theater", () => {
    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const groups = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const continuity = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateHomeSessionDoor.tsx");
    for (const src of [continuity]) {
      expect(src).toContain('data-obscur-visual="v6"');
      expect(src).toContain("product-door-surface");
      expect(src).not.toContain("Copy-copy");
      expect(src).not.toContain("Copy door");
      expect(src).not.toContain("Copy title-copy");
      expect(src).not.toMatch(/from ["']@\/app\/features/);
    }
    // S2 superseded TrustDoor stamp v6 → s2 · surface + no Copy theater retained
    expect(trust).toMatch(/data-obscur-visual=\{S2_VISUAL_STAMP\}|data-obscur-visual="(v6|s2)"/);
    expect(trust).toContain("product-door-surface");
    expect(trust).not.toContain("Copy-copy");
    expect(trust).not.toContain("Copy door");
    expect(trust).not.toContain("Copy title-copy");
    expect(trust).not.toMatch(/from ["']@\/app\/features/);
    // S3 superseded GroupsDoor stamp v6 → s3 · surface + no Copy theater retained
    expect(groups).toMatch(/data-obscur-visual=\{S3_VISUAL_STAMP\}|data-obscur-visual="(v6|s3)"/);
    expect(groups).toContain("product-door-surface");
    expect(groups).not.toContain("Copy-copy");
    expect(groups).not.toContain("Copy door");
    expect(groups).not.toContain("Copy title-copy");
    expect(groups).not.toMatch(/from ["']@\/app\/features/);
    // RF2 superseded Private home stamp v6 → rf2 · surface + no Copy theater retained
    expect(home).toMatch(/data-obscur-visual="(v6|rf2)"/);
    expect(home).toContain("product-door-surface");
    expect(home).not.toContain("Copy-copy");
    expect(home).not.toMatch(/from ["']@\/app\/features/);
    expect(trust).toContain("TrustProductHeader");
    expect(trust).toContain("trust-self-pubkey-copy");
    expect(groups).toContain("GroupsProductHeader");
    expect(groups).toContain("groups-copy-scope-id");
    expect(continuity).toContain("ContinuityProductHeader");
    expect(continuity).toContain("continuity-m4-code-out-copy");
    expect(home).toContain("home-session-base-url-copy");
  });

  it("ProductDoors rail/panel a11y wiring · focus ring CSS", () => {
    const doors = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    const rail = readText("apps/desktop-ui/src/donor/ProductDoorsRail.tsx");
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(doors).toContain('data-obscur-visual="v6"');
    expect(doors).toContain("aria-labelledby");
    expect(rail).toContain("aria-controls");
    expect(rail).toContain('data-obscur-visual="v6"');
    expect(css).toContain(":focus-visible");
    expect(css).toContain("obscur-focus-ring");
  });

  it("cue pins quarantined", () => {
    const readme = readText("apps/desktop-ui/src/_cue_retired_v6/README.md");
    const vitest = readText("apps/desktop-ui/vitest.config.ts");
    expect(readme).toContain("V6");
    expect(vitest).toContain("_cue_retired_v6");
  });
});
