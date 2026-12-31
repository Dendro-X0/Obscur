import { beforeEach, describe, expect, it, vi } from "vitest";
import { writeViteSettingsResidue } from "../settings/vite-settings-residue";
import { mirrorProfilesFaceChrome } from "./profiles-face-chrome";
import { resolveProfilesPickerFace } from "./profiles-picker-face";

describe("resolveProfilesPickerFace", () => {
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

  it("falls back to store label when residue empty", () => {
    const face = resolveProfilesPickerFace("default", "Default");
    expect(face.label).toBe("Default");
    expect(face.avatarUrl).toBe("");
    expect(face.fromIdentityResidue).toBe(false);
  });

  it("prefers displayName + avatarUrl from Settings residue", () => {
    writeViteSettingsResidue("default", {
      displayName: "DemoUser",
      username: "demo",
      avatarUrl: "data:image/png;base64,abc",
      description: "",
      friendCode: "",
      boundIdentityPublicKeyHex: "",
      relayList: [],
      privacySettings: {},
      uiSettings: {},
    });
    const face = resolveProfilesPickerFace("default", "Default");
    expect(face.label).toBe("DemoUser");
    expect(face.avatarUrl).toBe("data:image/png;base64,abc");
    expect(face.fromIdentityResidue).toBe(true);
  });

  it("uses username when displayName empty", () => {
    writeViteSettingsResidue("p2", {
      displayName: "",
      username: "alice",
      avatarUrl: "",
      description: "",
      friendCode: "",
      boundIdentityPublicKeyHex: "",
      relayList: [],
      privacySettings: {},
      uiSettings: {},
    });
    expect(resolveProfilesPickerFace("p2", "Profile 2").label).toBe("alice");
  });

  it("falls back to shared face index when residue missing", async () => {
    await mirrorProfilesFaceChrome({
      profileId: "other",
      displayName: "Other User",
      username: "",
      avatarUrl: "data:image/png;base64,yy",
      fs: {
        isSupported: () => false,
        ensureDirectory: async () => false,
        writeBytes: async () => false,
        readBytes: async () => null,
        writeText: async () => false,
        readText: async () => null,
        removeRelative: async () => false,
        writeBytesAbsolute: async () => false,
        pickSavePath: async () => null,
      },
    });
    const face = resolveProfilesPickerFace("other", "Profile slot");
    expect(face.label).toBe("Other User");
    expect(face.avatarUrl).toBe("data:image/png;base64,yy");
    expect(face.fromIdentityResidue).toBe(true);
  });
});
