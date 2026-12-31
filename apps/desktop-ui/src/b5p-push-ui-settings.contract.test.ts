/**
 * B5p — Push UI Settings.
 * Push delivery Pass / Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("B5p Push UI Settings", () => {
  it("pins design · non-claims", () => {
    const design = readText("specs/backend/b5p-push-ui-settings-design-2026-11.md");
    expect(design).toContain("B5p");
    expect(design).toContain("PushNotificationsPanel");
    expect(design).not.toMatch(/push delivery\s*\*\*Pass\*\*/i);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
  });

  it("wires panel · SettingsDoor · Home · no copy chrome · no features dump", () => {
    const panel = readText("apps/desktop-ui/src/settings/PushNotificationsPanel.tsx");
    expect(panel).toContain("settings-push-notifications");
    expect(panel).toContain("registerPushToken");
    expect(panel).toContain("clearPushToken");
    expect(panel).not.toContain("copyMessagePlaintext");
    expect(panel).not.toContain("@/app/features");

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("PushNotificationsPanel");
    expect(door).toContain("productSignalsPorts");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("productSignalsPorts={props.productSignalsPorts}");
  });
});
