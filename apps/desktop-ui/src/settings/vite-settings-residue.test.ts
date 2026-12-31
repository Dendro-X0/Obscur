import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  isViteSettingsCompactUi,
  readViteSettingsResidue,
  removeViteSettingsRelay,
  setViteSettingsRelayEnabled,
  upsertViteSettingsRelay,
  viteSettingsDisplayName,
  VITE_SETTINGS_RESIDUE_CHANGED_EVENT,
  writeViteSettingsResidue,
} from "./vite-settings-residue";

describe("vite-settings-residue (Cut 14.1 / R10)", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
      dispatchEvent: vi.fn(),
    });
  });

  it("persists displayName, username, avatar, description, privacy, ui, and relay list", () => {
    writeViteSettingsResidue("default", {
      displayName: "Alice",
      username: "alice",
      avatarUrl: "https://example.com/a.png",
      description: "  Local bio  ",
      friendCode: "OBSCUR-PL5TKJ",
      relayList: [],
      privacySettings: { hideReadReceipts: true },
      uiSettings: { compact: true },
    });
    upsertViteSettingsRelay("default", { url: "wss://a.example", enabled: true });
    const residue = readViteSettingsResidue("default");
    expect(residue.displayName).toBe("Alice");
    expect(residue.username).toBe("alice");
    expect(residue.avatarUrl).toBe("https://example.com/a.png");
    expect(residue.description).toBe("Local bio");
    expect(residue.friendCode).toBe("OBSCUR-PL5TKJ");
    expect(residue.privacySettings.hideReadReceipts).toBe(true);
    expect(residue.uiSettings.compact).toBe(true);
    expect(isViteSettingsCompactUi(residue)).toBe(true);
    expect(residue.relayList).toEqual([{ url: "wss://a.example", enabled: true }]);
    removeViteSettingsRelay("default", "wss://a.example");
    expect(readViteSettingsResidue("default").relayList).toEqual([]);
  });

  it("dispatches residue-changed on write (R10)", () => {
    writeViteSettingsResidue("default", {
      displayName: "",
      username: "",
      avatarUrl: "",
      description: "",
      friendCode: "",
      relayList: [],
      privacySettings: {},
      uiSettings: { compact: true },
    });
    expect(window.dispatchEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        type: VITE_SETTINGS_RESIDUE_CHANGED_EVENT,
      }),
    );
  });

  it("trims display name and toggles relay enabled (R11)", () => {
    writeViteSettingsResidue("default", {
      displayName: "  Ada  ",
      username: "  ada  ",
      avatarUrl: "  https://example.com/ada.png  ",
      description: "",
      friendCode: " obscur-ab12cd ",
      relayList: [{ url: "wss://a.example", enabled: true }],
      privacySettings: {},
      uiSettings: {},
    });
    expect(readViteSettingsResidue("default").friendCode).toBe("OBSCUR-AB12CD");
    expect(viteSettingsDisplayName(readViteSettingsResidue("default"))).toBe("Ada");
    expect(readViteSettingsResidue("default").username).toBe("ada");
    expect(readViteSettingsResidue("default").avatarUrl).toBe("https://example.com/ada.png");
    setViteSettingsRelayEnabled("default", "wss://a.example", false);
    expect(readViteSettingsResidue("default").relayList).toEqual([
      { url: "wss://a.example", enabled: false },
    ]);
    setViteSettingsRelayEnabled("default", "wss://a.example", true);
    expect(readViteSettingsResidue("default").relayList[0]?.enabled).toBe(true);
    expect(isViteSettingsCompactUi(readViteSettingsResidue("default"))).toBe(false);
  });
});
