import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  REMASTER_BP_DESKTOP_PX,
  REMASTER_BP_NARROW_PX,
  REMASTER_BP_TABLET_PX,
  REMASTER_BP_WIDE_PX,
  REMASTER_MESSENGER_NARROW_PX,
} from "./shell/remaster-breakpoints";
import { NARROW_MESSENGER_MAX_WIDTH_PX } from "./private-trust/chrome/narrow-messenger-pane";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR4 · four-width responsive + motion · ≠ Pass invent", () => {
  it("design + frontend spec + checklist", () => {
    const design = "specs/backend/human-first-remaster-hfr4-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr4.md";
    const checklist = "docs/assets/demo/v2.0.0/hfr4-responsive-cold-review-checklist.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, checklist))).toBe(true);
    expect(readText(design)).toContain("HFR4");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr4");
    expect(readText(checklist)).toContain("1536");
    expect(readText(checklist)).toContain("≠ invent");
  });

  it("MASTER breakpoints locked · sync with narrow messenger", () => {
    expect(REMASTER_BP_NARROW_PX).toBe(768);
    expect(REMASTER_BP_TABLET_PX).toBe(1024);
    expect(REMASTER_BP_DESKTOP_PX).toBe(1280);
    expect(REMASTER_BP_WIDE_PX).toBe(1536);
    expect(REMASTER_MESSENGER_NARROW_PX).toBe(NARROW_MESSENGER_MAX_WIDTH_PX);
    expect(REMASTER_MESSENGER_NARROW_PX).toBe(REMASTER_BP_NARROW_PX);
    const master = readText("design-system/MASTER.md");
    expect(master).toContain("768px");
    expect(master).toContain("1024px");
    expect(master).toContain("1280px");
    expect(master).toContain("1536px");
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("--bp-narrow: 768px");
    expect(css).toContain("--bp-tablet: 1024px");
    expect(css).toContain("--bp-desktop: 1280px");
    expect(css).toContain("--bp-wide: 1536px");
    expect(css).toContain("@media (min-width: 1024px)");
    expect(css).toContain("@media (min-width: 1280px)");
    expect(css).toContain("@media (min-width: 1536px)");
  });

  it("motion + hfr4 frame + human product-doors lede", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR4");
    expect(css).toContain(".conversation-row-surface:active");
    expect(css).toContain(".pt-chip:active");
    expect(css).toContain("obscur-door-enter");
    expect(css).toContain("prefers-reduced-motion");
    const frame = readText("apps/desktop-ui/src/donor/ResponsiveShellFrame.tsx");
    expect(frame).toContain('data-obscur-visual="hfr4"');
    const doors = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    expect(doors).toContain("everyday doors for this device");
    expect(doors).not.toContain("relationship_edge");
    expect(doors).not.toMatch(/from ["']@\/app\/features/);
  });

  it("verify wired", () => {
    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr4\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr4.contract.test.ts",
    );
  });
});
