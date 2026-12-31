/**
 * SID1 — Settings Identity densify continue.
 * Soft L3 invent false · Pass invent false · MainShell dump false · centered donor hero retained.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { SETTINGS_IDENTITY_DENSIFY_SID1_STAMP } from "./settings-identity-densify-sid1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SID1 Settings Identity densify continue", () => {
  it("stamps sid1 · wires chip form-order · densify root · invent laundry false", () => {
    expect(SETTINGS_IDENTITY_DENSIFY_SID1_STAMP).toBe("sid1");

    const card = readText("apps/desktop-ui/src/settings/SettingsIdentityCard.tsx");
    expect(card).toContain("SETTINGS_IDENTITY_DENSIFY_SID1_STAMP");
    expect(card).toContain("settings-identity-sip1-root--${SETTINGS_IDENTITY_DENSIFY_SID1_STAMP}");
    expect(card).toContain("settings-identity-card-hero--centered");
    expect(card).toMatch(
      /id:\s*"avatar"[\s\S]*id:\s*"display-name"[\s\S]*id:\s*"username"[\s\S]*id:\s*"description"[\s\S]*id:\s*"friend-code"[\s\S]*id:\s*"profiles"/,
    );
    expect(card).not.toMatch(/from ["']@\/app\/features/);
    expect(card).not.toMatch(/\bMainShell\b/);
  });

  it("pins SID1 CSS · hairline hero seam · no #fff bleach", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"))).toBe(true);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("settings-identity-sip1-root--sid1");
    expect(css).toContain("SID1");
    expect(css).toMatch(
      /\.settings-identity-sip1-root--sid1 \.settings-identity-card-hero--centered[\s\S]*border-bottom:/,
    );
    expect(css).not.toMatch(/\.settings-identity-sip1-root--sid1[^{]*\{[^}]*background:\s*#fff/s);
  });
});
