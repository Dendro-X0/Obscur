import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  applyRemasterThemeMode,
  isRemasterThemePreference,
  readRemasterThemePreference,
  resolveRemasterThemeMode,
} from "./remaster-theme";
import type { ViteSettingsResidue } from "../settings/vite-settings-residue";

const emptyResidue = (theme?: string): ViteSettingsResidue => ({
  displayName: "",
  username: "",
  avatarUrl: "",
  description: "",
  friendCode: "",
  relayList: [],
  privacySettings: {},
  uiSettings: theme === undefined ? {} : { theme },
});

describe("remaster-theme (HFR10)", () => {
  beforeEach(() => {
    const classList = {
      toggle: vi.fn(),
    };
    vi.stubGlobal("document", {
      documentElement: {
        classList,
        dataset: {} as Record<string, string>,
        style: {} as Record<string, string>,
      },
      querySelector: () => null,
    });
  });

  it("defaults preference to system and resolves light/dark", () => {
    expect(readRemasterThemePreference(emptyResidue())).toBe("system");
    expect(readRemasterThemePreference(emptyResidue("light"))).toBe("light");
    expect(isRemasterThemePreference("dark")).toBe(true);
    expect(isRemasterThemePreference("neon")).toBe(false);
    expect(resolveRemasterThemeMode("light")).toBe("light");
    expect(resolveRemasterThemeMode("dark")).toBe("dark");
    expect(resolveRemasterThemeMode("system", true)).toBe("dark");
    expect(resolveRemasterThemeMode("system", false)).toBe("light");
  });

  it("toggles html.dark and data-obscur-theme", () => {
    applyRemasterThemeMode("light");
    expect(document.documentElement.classList.toggle).toHaveBeenCalledWith("dark", false);
    expect(document.documentElement.dataset.obscurTheme).toBe("light");
    applyRemasterThemeMode("dark");
    expect(document.documentElement.classList.toggle).toHaveBeenCalledWith("dark", true);
    expect(document.documentElement.dataset.obscurTheme).toBe("dark");
  });
});
