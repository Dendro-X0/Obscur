import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR28,
  HUMAN_FIRST_HFR28_LOCALES,
  HUMAN_FIRST_HFR28_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR28_NAMED_ASK,
  HUMAN_FIRST_HFR28_OWNER,
  HUMAN_FIRST_HFR28_PASS_INVENT,
  HUMAN_FIRST_HFR28_PROOF_GATE,
  HUMAN_FIRST_HFR28_STAMP,
  HUMAN_FIRST_HFR28_SURFACES,
} from "./human-first-remaster-hfr28";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";
import { REMASTER_LOCALES } from "./i18n";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR28 · Settings polish + localization · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false", () => {
    const design = "specs/backend/human-first-remaster-hfr28-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr28.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("localization");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr28");
    expect(readText(spec)).toContain("en.json");
    expect(HUMAN_FIRST_HFR28).toBe(true);
    expect(HUMAN_FIRST_HFR28_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR28_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR28_NAMED_ASK).toBe("human-first-remaster HFR28");
    expect(HUMAN_FIRST_HFR28_PROOF_GATE).toBe("verify:human-first-remaster-hfr28");
    expect(HUMAN_FIRST_HFR28_OWNER).toContain("i18n");
    expect(HUMAN_FIRST_HFR28_STAMP).toBe("hfr28");
    expect([...HUMAN_FIRST_HFR28_LOCALES]).toEqual([...REMASTER_LOCALES]);
    expect([...HUMAN_FIRST_HFR28_SURFACES]).toEqual([
      "remaster-i18n",
      "settings-language",
      "settings-door-layout--hfr28",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr28");
  });

  it("ships en template + five locale packs · provider wire · no PWA dump", () => {
    for (const locale of HUMAN_FIRST_HFR28_LOCALES) {
      const path = `apps/desktop-ui/src/i18n/locales/${locale}.json`;
      expect(existsSync(join(REPO_ROOT, path))).toBe(true);
      const bundle = JSON.parse(readText(path)) as { translation: Record<string, string> };
      expect(bundle.translation["settings.data.title"]).toBeTruthy();
      expect(bundle.translation["settings.privacy.language"]).toBeTruthy();
      expect(bundle.translation["settings.tabs.data"]).toBeTruthy();
    }

    const en = JSON.parse(readText("apps/desktop-ui/src/i18n/locales/en.json")) as {
      translation: Record<string, string>;
    };
    expect(en.translation["settings.data.wipe.submit"]).toBe("Delete account");
    expect(en.translation["settings.filter.placeholder"]).toContain("Identity");

    const provider = readText("apps/desktop-ui/src/i18n/RemasterI18nProvider.tsx");
    expect(provider).toContain("useRemasterI18n");
    expect(provider).toContain("setLanguage");

    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("RemasterI18nProvider");

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("HUMAN_FIRST_HFR28_STAMP");
    expect(door).toContain("settings-language-options");
    expect(door).toContain('t("settings.data.wipe.submit")');
    expect(door).not.toContain("@/app/features");

    const nav = readText("apps/desktop-ui/src/settings/SettingsSectionNav.tsx");
    expect(nav).toContain("useRemasterI18n");
    expect(nav).toContain("settingsSectionLabelKey");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR28");
    expect(css).toContain("min-height: 2.25rem");
    expect(css).toContain("settings-door-layout--hfr28");

    const master = readText("design-system/MASTER.md");
    expect(master).toContain("HFR28");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:human-first-remaster-hfr28");
  });
});
