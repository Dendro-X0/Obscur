import { afterEach, describe, expect, it } from "vitest";
import { createLabPrivateTrustHomePorts } from "./lab-private-trust-ports";
import {
  getVitePrivateTrustStorageKey,
  readVitePrivateTrustResidue,
} from "./vite-private-trust-residue";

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

describe("vite private-trust lab residue (Hub CX)", () => {
  const previousLocalStorage = globalThis.localStorage;
  const previousWindow = globalThis.window;
  const profileId = "vite-pt-residue";

  afterEach(() => {
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: previousLocalStorage,
    });
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: previousWindow,
    });
  });

  it("survives recreate · thread + preview reload", async () => {
    const storage = new MemoryStorage();
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: storage,
    });
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: { localStorage: storage },
    });
    storage.removeItem(getVitePrivateTrustStorageKey(profileId));

    const first = createLabPrivateTrustHomePorts({
      preferPrivateDc: true,
      profileId,
      persistResidue: true,
    });
    first.ensurePeerConversation?.("aabbccddeeff00112233445566778899aabbccddeeff00112233445566778899");
    const peer = "aabbccddeeff00112233445566778899aabbccddeeff00112233445566778899";
    const sent = await first.sendDm({
      conversationId: peer,
      body: "reload-safe hello",
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);

    const residue = readVitePrivateTrustResidue(profileId);
    expect(residue.conversations.some((row) => row.id === peer)).toBe(true);
    expect(residue.messagesByConversation[peer]?.some((row) => row.body === "reload-safe hello")).toBe(true);

    const second = createLabPrivateTrustHomePorts({
      preferPrivateDc: true,
      profileId,
      persistResidue: true,
    });
    const thread = await second.listMessages(peer);
    expect(thread.some((row) => row.body === "reload-safe hello")).toBe(true);
    const conversations = await second.listConversations();
    expect(conversations.find((row) => row.id === peer)?.preview).toBe("reload-safe hello");
  });
});
