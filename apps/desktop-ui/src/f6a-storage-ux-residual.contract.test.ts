import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  F6A_AV_INVENT,
  F6A_PEER_CAS_INVENT,
  F6A_PRODUCTION_DHT_PASS,
  F6A_SETTINGS_DATA_LAB_GATED,
  F6A_SETTINGS_OPEN_FILES,
  F6A_STORAGE_UX_RESIDUAL_TIP,
  F6A_VAULT_INDEX_LAB_GATED,
} from "./f6a-storage-ux-residual";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("F6a storage UX residual", () => {
  it("pins design · productionDhtPass false · ≠ peer CAS invent", () => {
    const design = readText(
      "specs/backend/f6a-storage-ux-residual-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-f6a-storage-ux-residual.md");
    expect(design).toContain("settings-open-files");
    expect(design).toContain("storage-vault-index");
    expect(design).toContain("productionDhtPass=false");
    expect(design).not.toMatch(/productionDhtPass\s*=\s*true/);
    expect(design).toContain("peer CAS");
    expect(spec).toContain("verify:f6a-storage-ux-residual");
    expect(F6A_STORAGE_UX_RESIDUAL_TIP).toBe(true);
    expect(F6A_PRODUCTION_DHT_PASS).toBe(false);
    expect(F6A_PEER_CAS_INVENT).toBe(false);
    expect(F6A_AV_INVENT).toBe(false);
    expect(F6A_SETTINGS_OPEN_FILES && F6A_VAULT_INDEX_LAB_GATED && F6A_SETTINGS_DATA_LAB_GATED).toBe(true);
  });

  it("wires Settings→Files · lab gates · CSS demo hide without MainShell", () => {
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const storage = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    const openFiles = readText("apps/desktop-ui/src/storage/open-files-door-event.ts");
    const css = readText("apps/desktop-ui/src/styles.css");
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");

    expect(settings).toContain('data-testid="settings-open-files"');
    expect(settings).toContain('data-testid="settings-open-files-cta"');
    expect(settings).toContain("dispatchRemasterOpenFilesDoor");
    expect(settings).toContain("productionDhtPass false");
    expect(settings).toMatch(
      /data-testid="settings-dm-tombstones"[\s\S]*data-lab-soak-panel="true"/,
    );
    expect(settings).toMatch(
      /data-testid="settings-outbox-due"[\s\S]*data-lab-soak-panel="true"/,
    );
    expect(settings).toMatch(
      /data-testid="settings-dr-sessions"[\s\S]*data-lab-soak-panel="true"/,
    );
    expect(settings).toContain('data-testid="settings-profile-wipe"');
    expect(storage).toMatch(
      /data-testid="storage-vault-index"[\s\S]*data-lab-soak-panel="true"/,
    );
    expect(storage).toContain('data-testid="storage-attach"');
    expect(openFiles).toContain("REMASTER_OPEN_FILES_DOOR_EVENT");
    expect(css).toContain('[data-demo-face="true"] [data-lab-soak-panel="true"]');
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/quarantine/QuarantinePanel.tsx",
    ))).toBe(true);
    expect(settings).not.toMatch(/from ["']@\/app\/features/);
    expect(uiPkg).toContain("verify:f6a-storage-ux-residual");
    expect(rootPkg).toContain("verify:f6a-storage-ux-residual");
  });
});
