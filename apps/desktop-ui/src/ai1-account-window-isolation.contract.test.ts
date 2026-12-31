import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  ACCOUNT_WINDOW_ISOLATION_AI1,
  ACCOUNT_WINDOW_ISOLATION_AI1_LAW,
  ACCOUNT_WINDOW_ISOLATION_AI1_NAMED_ASK,
  ACCOUNT_WINDOW_ISOLATION_AI1_OWNER,
  ACCOUNT_WINDOW_ISOLATION_AI1_PROOF_GATE,
  ACCOUNT_WINDOW_ISOLATION_AI1_SOFT_L3_INVENT,
  ACCOUNT_WINDOW_ISOLATION_AI1_STAMP,
  evaluateAccountWindowIsolationReadiness,
} from "./account-window-isolation-ai1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("AI1 · account↔window isolation contract", () => {
  it("pins law · invent false · readiness", () => {
    expect(existsSync(join(REPO_ROOT, ACCOUNT_WINDOW_ISOLATION_AI1_LAW))).toBe(true);
    expect(readText(ACCOUNT_WINDOW_ISOLATION_AI1_LAW)).toContain("L-ACCOUNT-WINDOW-1TO1");
    expect(ACCOUNT_WINDOW_ISOLATION_AI1).toBe(true);
    expect(ACCOUNT_WINDOW_ISOLATION_AI1_STAMP).toBe("ai1");
    expect(ACCOUNT_WINDOW_ISOLATION_AI1_NAMED_ASK).toContain("AI1");
    expect(ACCOUNT_WINDOW_ISOLATION_AI1_PROOF_GATE).toBe("verify:ai1-account-window-isolation");
    expect(ACCOUNT_WINDOW_ISOLATION_AI1_OWNER).toContain("account-window-isolation-ai1");
    expect(ACCOUNT_WINDOW_ISOLATION_AI1_SOFT_L3_INVENT).toBe(false);
    expect(evaluateAccountWindowIsolationReadiness().oneToOne).toBe(true);
  });

  it("wires Settings delete · create refuse · Profiles create&open · package script", () => {
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("deleteAccountAndProfileWindow");
    expect(settings).toContain("ACCOUNT_WINDOW_ISOLATION_AI1_STAMP");
    expect(settings).toContain("data-ai1");

    const unlock = readText("apps/desktop-ui/src/auth/vite-passphrase-device-unlock.ts");
    expect(unlock).toContain("already has an account");
    expect(unlock).toContain("AI1");

    const manage = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");
    expect(manage).toContain("openFreshProfileWindowForAccount");
    expect(manage).toContain("Create & open");

    const lab = readText("apps/desktop-ui/src/profiles/lab-profiles-store-ports.ts");
    expect(lab).toContain('id === "default"');
    expect(lab).not.toContain("id === activeId()");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ai1-account-window-isolation");

    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain("Delete account");
  });
});
