import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearProfilesFaceChrome,
  loadProfilesFaceChrome,
  mirrorProfilesFaceChrome,
  parseProfilesFaceChrome,
  profilesFaceChromeRelativePath,
  readProfilesFaceChromeFromIndex,
} from "./profiles-face-chrome";

describe("profiles-face-chrome", () => {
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

  it("paths under profiles/{id}/face.chrome.json", () => {
    expect(profilesFaceChromeRelativePath("default")).toBe("profiles/default/face.chrome.json");
  });

  it("mirrors into shared index and reloads", async () => {
    const face = await mirrorProfilesFaceChrome({
      profileId: "p2",
      displayName: "Alice",
      username: "alice",
      avatarUrl: "data:image/png;base64,xx",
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
    expect(face?.displayName).toBe("Alice");
    expect(readProfilesFaceChromeFromIndex("p2")?.avatarUrl).toBe("data:image/png;base64,xx");
    expect((await loadProfilesFaceChrome("p2"))?.username).toBe("alice");
  });

  it("parses chrome payload", () => {
    expect(parseProfilesFaceChrome("x", {
      displayName: " Demo ",
      username: "",
      avatarUrl: "",
      updatedAtUnixMs: 1,
    })).toEqual({
      profileId: "x",
      displayName: "Demo",
      username: "",
      avatarUrl: "",
      updatedAtUnixMs: 1,
    });
  });

  it("clears face index entry on identity recreate", async () => {
    await mirrorProfilesFaceChrome({
      profileId: "default",
      displayName: "Tester 1",
      username: "",
      avatarUrl: "data:image/png;base64,xx",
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
    expect(readProfilesFaceChromeFromIndex("default")?.displayName).toBe("Tester 1");
    await clearProfilesFaceChrome({
      profileId: "default",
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
    expect(readProfilesFaceChromeFromIndex("default")).toBeNull();
  });
});
