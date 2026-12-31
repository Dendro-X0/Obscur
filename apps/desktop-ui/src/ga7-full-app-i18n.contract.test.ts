import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  GA7,
  GA7_DOORS_I18N_WIRED,
  GA7_DOORS_WIRE_LANDED,
  GA7_ENV_ASK,
  GA7_FULL_APP_I18N_CLAIMABLE,
  GA7_GA_CLAIMABLE,
  GA7_LAB_ENGLISH_RETAINED,
  GA7_MAIN_SHELL_DUMP,
  GA7_NAMED_ASK,
  GA7_OWNER,
  GA7_PASS_INVENT,
  GA7_PASS_STAMP,
  GA7_PROOF_GATE,
  GA7_RESIDUAL_WIRE_LANDED,
  GA7_SETTINGS_TEMPLATE_RETAINED,
  GA7_STAMP,
  GA7_SURFACES,
} from "./ga7-full-app-i18n";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA7 · full-app i18n · GA7c Pass stamp", () => {
  it("pins design · claimable true · residual wired · gaClaimable false", () => {
    const design = "specs/backend/ga7-full-app-i18n-design-2026-12.md";
    const spec = "docs/frontend-spec-ga7-full-app-i18n.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA7c");
    expect(readText(design)).toContain("GA7_FULL_APP_I18N_CLAIMABLE");
    expect(readText(spec)).toContain("verify:ga7");
    expect(GA7).toBe(true);
    expect(GA7_PASS_INVENT).toBe(false);
    expect(GA7_FULL_APP_I18N_CLAIMABLE).toBe(true);
    expect(GA7_PASS_STAMP).toBe("ga7c");
    expect(GA7_DOORS_WIRE_LANDED).toBe(true);
    expect(GA7_RESIDUAL_WIRE_LANDED).toBe(true);
    expect(GA7_SETTINGS_TEMPLATE_RETAINED).toBe(true);
    expect(GA7_MAIN_SHELL_DUMP).toBe(false);
    expect(GA7_GA_CLAIMABLE).toBe(false);
    expect(GA7_ENV_ASK).toBe(false);
    expect(GA7_NAMED_ASK).toBe("GA7 full-app i18n");
    expect(GA7_PROOF_GATE).toBe("verify:ga7");
    expect(GA7_OWNER).toContain("remaster-i18n");
    expect(GA7_STAMP).toBe("ga7");
    expect(GA7_DOORS_I18N_WIRED).toContain("auth/AuthDoor");
    expect(GA7_DOORS_I18N_WIRED).toContain("groups/GroupsCreateRoomDialog");
    expect(GA7_DOORS_I18N_WIRED).toContain("settings/SettingsDoor");
    expect(GA7_LAB_ENGLISH_RETAINED.length).toBeGreaterThanOrEqual(3);
    expect(readText("apps/desktop-ui/src/settings/SettingsDoor.tsx")).toContain(
      "settings.status.identitySaved",
    );
    expect(readText("apps/desktop-ui/src/storage/StorageDoor.tsx")).toContain(
      "files.vault.empty.none",
    );
    expect(readText("apps/desktop-ui/src/groups/GroupsScopeNav.tsx")).toContain(
      "useRemasterI18n",
    );
    expect(readText("apps/desktop-ui/src/i18n/locales/en.json")).toContain(
      "groups.create.title",
    );
    expect([...GA7_SURFACES]).toEqual([
      "ga7-full-app-i18n",
      "remaster-i18n",
      "GA7_FULL_APP_I18N_CLAIMABLE",
    ]);
  });

  it("locale bundles exist · checklist GA7 · package verify", () => {
    for (const locale of ["en", "cn", "es", "fr", "de"]) {
      expect(existsSync(join(REPO_ROOT, `apps/desktop-ui/src/i18n/locales/${locale}.json`))).toBe(true);
    }
    const en = JSON.parse(
      readText("apps/desktop-ui/src/i18n/locales/en.json"),
    ) as { translation: Record<string, string> };
    expect(Object.keys(en.translation).length).toBeGreaterThan(200);
    expect(en.translation["auth.unlock.title"]).toBeTruthy();
    expect(en.translation["settings.status.identitySaved"]).toBeTruthy();

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga7");
    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA7");
    expect(checklist).toContain("Full-app i18n");
  });
});
