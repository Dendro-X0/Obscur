import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  GA1C,
  GA1C_GA_CLAIMABLE,
  GA1C_MAIN_SHELL_DUMP,
  GA1C_NAMED_ASK,
  GA1C_OLM_PASS,
  GA1C_OWNER,
  GA1C_PASS_INVENT,
  GA1C_PROOF_GATE,
  GA1C_STAMP,
  GA1C_SURFACES,
  GA1C_TOR_VERIFIED,
} from "./ga1c-settings-residual-headers";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA1c · Settings residual headers · t() · gaClaimable false", () => {
  it("pins design · frontend · invent false", () => {
    const design = "specs/backend/ga1-remaster-daily-depth-design-2026-12.md";
    const spec = "docs/frontend-spec-ga1c-settings-residual-headers.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA1c");
    expect(readText(design)).toContain("Tor/Calls/Search/Matrix");
    expect(readText(spec)).toContain("verify:ga1c");
    expect(readText(spec)).toContain("settings.matrix");
    expect(GA1C).toBe(true);
    expect(GA1C_PASS_INVENT).toBe(false);
    expect(GA1C_TOR_VERIFIED).toBe(false);
    expect(GA1C_OLM_PASS).toBe(false);
    expect(GA1C_MAIN_SHELL_DUMP).toBe(false);
    expect(GA1C_GA_CLAIMABLE).toBe(false);
    expect(GA1C_NAMED_ASK).toBe("GA1c settings residual headers");
    expect(GA1C_PROOF_GATE).toBe("verify:ga1c");
    expect(GA1C_OWNER).toContain("SettingsDoor");
    expect(GA1C_STAMP).toBe("ga1c");
    expect([...GA1C_SURFACES]).toEqual([
      "settings.matrix",
      "settings.tor",
      "settings.calls",
      "settings.search",
    ]);
  });

  it("wires Matrix · Tor · Calls · Search headers via t() · no PWA dump", () => {
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("GA1C_STAMP");
    expect(settings).toContain("settings.calls.title");
    expect(settings).toContain("settings.calls.honesty");
    expect(settings).toContain("settings.search.title");
    expect(settings).toContain("settings.search.honesty");
    expect(settings).not.toContain("HUMAN_FIRST_HFR6_CALLS_TITLE");
    expect(settings).not.toContain("@/app/features");

    const matrix = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(matrix).toContain("useRemasterI18n");
    expect(matrix).toContain("settings.matrix.title");
    expect(matrix).toContain("settings.matrix.honesty");
    expect(matrix).toContain("GA1C_STAMP");

    const tor = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    expect(tor).toContain("useRemasterI18n");
    expect(tor).toContain("settings.tor.title");
    expect(tor).toContain("settings.tor.honesty");
    expect(tor).toContain("GA1C_STAMP");

    const en = JSON.parse(readText("apps/desktop-ui/src/i18n/locales/en.json")) as {
      translation: Record<string, string>;
    };
    expect(en.translation["settings.tor.honesty"]).toContain("Optional Tor");
    expect(en.translation["settings.calls.honesty"]).toContain("Voice preferences");

    for (const locale of ["cn", "es", "fr", "de"] as const) {
      const bundle = JSON.parse(
        readText(`apps/desktop-ui/src/i18n/locales/${locale}.json`),
      ) as { translation: Record<string, string> };
      expect(bundle.translation["settings.tor.honesty"]).toBeTruthy();
      expect(bundle.translation["settings.calls.honesty"]).toBeTruthy();
      expect(bundle.translation["settings.search.hits"]).toContain("{n}");
    }

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("GA1c");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga1c");

    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA1c");
  });
});
