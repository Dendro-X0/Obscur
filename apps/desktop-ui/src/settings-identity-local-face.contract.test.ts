/**
 * Identity local face — username / avatar / friend code / import-export honesty.
 * ≠ avatar upload Pass · ≠ relay sync Pass · ≠ Continuity invent.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (rel: string): string => readFileSync(join(REPO_ROOT, rel), "utf8");

describe("settings identity local face", () => {
  it("wires comprehensive Identity fields + local storage honesty", () => {
    const card = readText("apps/desktop-ui/src/settings/SettingsIdentityCard.tsx");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const residue = readText("apps/desktop-ui/src/settings/vite-settings-residue.ts");
    const bundle = readText("apps/desktop-ui/src/settings/local-profile-face-bundle.ts");

    expect(residue).toContain("username: string");
    expect(residue).toContain("avatarUrl: string");
    expect(residue).toContain("description: string");
    expect(bundle).toContain("obscur.local-profile-face.v1");
    expect(bundle).toContain("≠ Continuity sealed backup");
    expect(bundle).toContain("description");

    expect(card).toContain("settings-username");
    expect(card).toContain("settings-description");
    expect(card).toContain("settings-avatar-label");
    expect(card).toContain("settings-friend-code");
    expect(card).toContain("settings-friend-code-suffix");
    expect(card).toContain("settings-friend-code-random");
    expect(card).toContain("settings-friend-code-copy");
    expect(card).toContain("Copy friend code");
    expect(card).not.toContain("settings-friend-code-paste");
    expect(card).toContain("FRIEND_CODE_PREFIX");
    expect(card).toContain("settings-avatar-choose");
    expect(card).toContain("settings-avatar-file-input");
    expect(card).toContain("settings-friend-code-duplicate");
    expect(card).toContain("settings-identity-export");
    expect(card).toContain("settings-identity-import");
    expect(card).toContain("Backup on this device");
    expect(card).toContain("not synced through relays");
    expect(card).toContain("Picture from this device");
    expect(card).not.toContain("Avatar URL");
    expect(card).not.toContain("Derived from this window’s public key (OB2)");

    expect(door).toContain("onExportLocalFace");
    expect(door).toContain("onImportLocalFace");
    expect(door).toContain("generateUniqueLocalFriendCode");
    expect(door).toContain("readLocalAvatarFile");
    expect(door).toContain("checkLocalFriendCodeUniqueness");
    expect(door).toContain("onCopyFriendCode");
    expect(door).not.toContain("onPasteFriendCode");
    expect(door).toContain("clipboard.writeText");
    expect(door).not.toContain("clipboard.readText");
    expect(door).not.toContain("encodeFriendCodeV2");
    expect(door).toContain("username");
    expect(door).toContain("avatarUrl");
    expect(door).toContain("friendCode");
  });
});
