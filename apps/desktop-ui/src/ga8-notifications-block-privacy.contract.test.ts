import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  classifyGa8DepthReadiness,
  GA8,
  GA8_DEPTH_CLAIMABLE,
  GA8_DEPTH_OWED,
  GA8_ENV_ASK,
  GA8_GA_CLAIMABLE,
  GA8_MAIN_SHELL_DUMP,
  GA8_NAMED_ASK,
  GA8_OWNER,
  GA8_PASS_INVENT,
  GA8_PASS_STAMP,
  GA8_PROOF_GATE,
  GA8_PUSH_DELIVERY_PASS_INVENT,
  GA8_PWA_SETTINGS_DUMP,
  GA8_STAMP,
  GA8_SURFACES,
  GA8_THIN_FACES_RETAINED,
  GA8B_FACES_LANDED,
  GA8B_STAMP,
  GA8C_FACES_LANDED,
  GA8C_STAMP,
} from "./ga8-notifications-block-privacy";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA8 · notifications/block/privacy · GA8c Pass · gaClaimable false", () => {
  it("pins design · frontend · GA8c stamp · faces landed", () => {
    const design = "specs/backend/ga8-notifications-block-privacy-design-2026-12.md";
    const spec = "docs/frontend-spec-ga8-notifications-block-privacy.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA8c");
    expect(readText(spec)).toContain("verify:ga8");
    expect(GA8).toBe(true);
    expect(GA8_PASS_INVENT).toBe(false);
    expect(GA8_DEPTH_CLAIMABLE).toBe(true);
    expect(GA8_PUSH_DELIVERY_PASS_INVENT).toBe(false);
    expect(GA8_MAIN_SHELL_DUMP).toBe(false);
    expect(GA8_PWA_SETTINGS_DUMP).toBe(false);
    expect(GA8_GA_CLAIMABLE).toBe(false);
    expect(GA8_ENV_ASK).toBe(false);
    expect(GA8_NAMED_ASK).toBe("GA8 notifications block privacy");
    expect(GA8_PROOF_GATE).toBe("verify:ga8");
    expect(GA8_OWNER).toContain("SettingsDoor");
    expect(GA8_STAMP).toBe("ga8");
    expect(GA8B_STAMP).toBe("ga8b");
    expect(GA8C_STAMP).toBe("ga8c");
    expect(GA8_PASS_STAMP).toBe("ga8c");
    expect(GA8_THIN_FACES_RETAINED).toContain("settings/PushNotificationsPanel");
    expect(GA8B_FACES_LANDED).toContain("settings/NotificationPreferencesPanel");
    expect(GA8C_FACES_LANDED).toContain("settings privacy receipts card");
    expect(GA8_DEPTH_OWED).toEqual([]);
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/settings/NotificationPreferencesPanel.tsx"))).toBe(true);
    expect(readText("apps/desktop-ui/src/settings/SettingsDoor.tsx")).toContain("hideReadReceipts");
    expect(readText("apps/desktop-ui/src/settings/SettingsDoor.tsx")).toContain("hideTypingIndicators");
    expect(readText("apps/desktop-ui/src/settings/SettingsDoor.tsx")).toContain("hidePresenceShare");
    expect(readText("apps/desktop-ui/src/settings/SettingsDoor.tsx")).toContain("settings-privacy-receipts-card");
    expect(readText("apps/desktop-ui/src/settings/SettingsDoor.tsx")).toContain("NotificationPreferencesPanel");
    expect(readText("apps/desktop-ui/src/trust/TrustDoor.tsx")).toContain("trust-block-form");
    expect(readText("apps/desktop-ui/src/i18n/locales/en.json")).toContain("settings.privacy.hideTyping");
    expect([...GA8_SURFACES]).toEqual([
      "ga8-notifications-block-privacy",
      "PushNotificationsPanel",
      "NotificationPreferencesPanel",
      "GA8_DEPTH_CLAIMABLE",
    ]);
  });

  it("readiness Ready + depthClaimable true when GA8c faces up · gaClaimable false", () => {
    const thinOnly = classifyGa8DepthReadiness({
      thinFacesPresent: true,
      notificationsPrefReady: false,
      blocklistFaceReady: false,
      privacyPolishReady: false,
    });
    expect(thinOnly.classification).toBe("Blocked");
    expect(thinOnly.depthClaimable).toBe(false);

    const ready = classifyGa8DepthReadiness({
      thinFacesPresent: true,
      notificationsPrefReady: true,
      blocklistFaceReady: true,
      privacyPolishReady: true,
    });
    expect(ready.classification).toBe("Ready");
    expect(ready.depthClaimable).toBe(true);
    expect(ready.detail).toContain("GA8c");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga8");
    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA8");
    expect(checklist).toMatch(/[Nn]otifications/);
  });
});
