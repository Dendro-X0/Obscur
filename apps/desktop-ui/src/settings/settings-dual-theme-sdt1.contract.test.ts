import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_DUAL_THEME_SDT1_PASS_INVENT,
  SETTINGS_DUAL_THEME_SDT1_STAMP,
  SETTINGS_DUAL_THEME_SDT1_VISUAL,
} from "./settings-dual-theme-sdt1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("settings dual-theme SDT1 · ≠ invent Pass", () => {
  it("pins frontend spec · stamp · honesty", () => {
    const spec = "docs/frontend-spec-settings-dual-theme-sdt1.md";
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(spec)).toContain("sdt1");
    expect(readText(spec)).toContain("dual");
    expect(SETTINGS_DUAL_THEME_SDT1_STAMP).toBe("sdt1");
    expect(SETTINGS_DUAL_THEME_SDT1_PASS_INVENT).toBe(false);
    expect(SETTINGS_DUAL_THEME_SDT1_VISUAL).toContain("--settings-fill");
  });

  it("CSS uses theme tokens · no light-only #fff Settings fills · dark pair present", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("SDT1");
    expect(css).toContain(".dark .settings-door.settings-door--scc1");
    expect(css).toContain("var(--card)");
    expect(css).toContain("var(--background)");
    // SCC1 block must not hard-code paper white fills (bleaches dark).
    const scc1 = css.slice(css.indexOf("/* SCC1 — Settings contrast"));
    const scc1Head = scc1.slice(0, 4500);
    expect(scc1Head).not.toMatch(/--settings-fill:\s*#fff/);
    expect(scc1Head).not.toMatch(/background:\s*#fff\s*!important/);
  });
});
