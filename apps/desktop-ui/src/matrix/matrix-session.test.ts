import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearMatrixSession,
  getMatrixSessionStorageKey,
  hasMatrixSession,
  readMatrixSession,
  writeMatrixSession,
} from "./matrix-session";

const memory = new Map<string, string>();

describe("matrix-session", () => {
  beforeEach(() => {
    memory.clear();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => memory.get(key) ?? null,
        setItem: (key: string, value: string) => {
          memory.set(key, value);
        },
        removeItem: (key: string) => {
          memory.delete(key);
        },
      },
    });
    clearMatrixSession("lab");
  });

  it("scopes storage by profile", () => {
    expect(getMatrixSessionStorageKey("alice")).toContain("alice");
    writeMatrixSession({
      homeserverUrl: "https://hs.example/",
      userId: "@a:hs.example",
      accessToken: "tok",
    }, "lab");
    expect(hasMatrixSession("lab")).toBe(true);
    expect(readMatrixSession("lab")?.homeserverUrl).toBe("https://hs.example");
    expect(hasMatrixSession("other")).toBe(false);
    clearMatrixSession("lab");
    expect(hasMatrixSession("lab")).toBe(false);
  });
});
