import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  clearAllSessionSigningKeysForTests,
  clearSessionSigningKey,
  clearSessionSigningKeyMemoryForTests,
  getSessionSigningKeyStorageKey,
  readSessionSigningKey,
  setSessionSigningKey,
} from "./session-signing-key";

class MemoryStorage implements Storage {
  private readonly map = new Map<string, string>();

  get length(): number {
    return this.map.size;
  }

  clear(): void {
    this.map.clear();
  }

  getItem(key: string): string | null {
    return this.map.has(key) ? this.map.get(key)! : null;
  }

  key(index: number): string | null {
    return [...this.map.keys()][index] ?? null;
  }

  removeItem(key: string): void {
    this.map.delete(key);
  }

  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
}

describe("session-signing-key", () => {
  const previousSessionStorage = globalThis.sessionStorage;
  let storage: MemoryStorage;

  beforeEach(() => {
    storage = new MemoryStorage();
    Object.defineProperty(globalThis, "sessionStorage", {
      configurable: true,
      value: storage,
    });
    clearAllSessionSigningKeysForTests();
  });

  afterEach(() => {
    clearAllSessionSigningKeysForTests();
    Object.defineProperty(globalThis, "sessionStorage", {
      configurable: true,
      value: previousSessionStorage,
    });
  });

  it("stores and clears memory keys", () => {
    const key = "ab".repeat(32);
    setSessionSigningKey("p1", key as never);
    expect(readSessionSigningKey("p1")).toBe(key);
    clearSessionSigningKey("p1");
    expect(readSessionSigningKey("p1")).toBeNull();
  });

  it("survives memory clear via sessionStorage hydrate (refresh / HMR)", () => {
    const key = "cd".repeat(32);
    setSessionSigningKey("profile-2", key as never);
    expect(storage.getItem(getSessionSigningKeyStorageKey("profile-2"))).toBe(key);

    // Simulate module remount · memory Map empty, sessionStorage intact.
    clearSessionSigningKeyMemoryForTests();
    expect(readSessionSigningKey("profile-2")).toBe(key);
  });

  it("Lock clears both memory and session mirror", () => {
    const key = "ef".repeat(32);
    setSessionSigningKey("default", key as never);
    clearSessionSigningKey("default");
    expect(readSessionSigningKey("default")).toBeNull();
    expect(storage.getItem(getSessionSigningKeyStorageKey("default"))).toBeNull();
  });
});
