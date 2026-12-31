import { afterEach, describe, expect, it } from "vitest";
import {
  getViteIdentityRecordStorageKey,
  type ViteIdentityRecord,
} from "../auth/vite-passphrase-device-unlock";
import { encodeFriendCodeV2 } from "../trust/share-contact-wave-b";
import { writeViteSettingsResidue, EMPTY_VITE_SETTINGS_RESIDUE } from "../settings/vite-settings-residue";
import {
  publishFriendCodeDeviceClaim,
  resetFriendCodeDeviceClaimsForTests,
} from "../settings/friend-code-device-claims";
import {
  discoveryPeopleResolveStatus,
  normalizeDiscoveryFriendCode,
  resolveDiscoveryPeopleQuery,
} from "./discovery-people-resolve";

const PUBKEY = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
const PEER_PUBKEY = "abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789";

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

describe("discovery-people-resolve", () => {
  const previousLocalStorage = globalThis.localStorage;
  const previousWindow = globalThis.window;
  let storage: MemoryStorage;

  afterEach(() => {
    resetFriendCodeDeviceClaimsForTests(storage);
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: previousLocalStorage,
    });
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: previousWindow,
    });
  });

  it("normalizes OBSCUR vanity codes", () => {
    expect(normalizeDiscoveryFriendCode("obscur-9bkuzb")).toBe("OBSCUR-9BKUZB");
    expect(normalizeDiscoveryFriendCode("9BKUZB")).toBe("OBSCUR-9BKUZB");
    expect(normalizeDiscoveryFriendCode("too-short")).toBeNull();
  });

  it("resolves hex and OB2 to pubkey Exact Match", () => {
    expect(resolveDiscoveryPeopleQuery(PUBKEY)).toEqual({
      kind: "pubkey",
      pubkey: PUBKEY,
      via: "hex",
    });

    const ob2 = encodeFriendCodeV2({ pubkey: PUBKEY });
    expect(resolveDiscoveryPeopleQuery(ob2)).toEqual({
      kind: "pubkey",
      pubkey: PUBKEY,
      via: "ob2",
    });
  });

  it("keeps Share Me contact-card label + avatar for CRM apply", async () => {
    const { buildShareContactCard, encodeContactCard } = await import("../trust/share-contact-wave-b");
    const token = encodeContactCard(buildShareContactCard({
      pubkey: PUBKEY,
      label: "DemoUser",
      avatarUrl: "https://example.com/a.png",
      nowUnixMs: Date.now(),
      ttlMs: 60_000,
    }));
    expect(resolveDiscoveryPeopleQuery(token)).toEqual({
      kind: "pubkey",
      pubkey: PUBKEY,
      via: "card",
      label: "DemoUser",
      avatarUrl: "https://example.com/a.png",
    });
  });

  it("matches local Settings vanity friend codes on this device", () => {
    storage = new MemoryStorage();
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: { localStorage: storage },
    });
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: storage,
    });
    writeViteSettingsResidue("peer-a", {
      ...EMPTY_VITE_SETTINGS_RESIDUE,
      displayName: "Tester 2",
      username: "tester2",
      avatarUrl: "data:image/png;base64,aaa",
      description: "Lab peer on this device",
      friendCode: "OBSCUR-9BKUZB",
    });

    expect(resolveDiscoveryPeopleQuery("OBSCUR-9BKUZB", storage)).toEqual({
      kind: "local_friend_code",
      friendCode: "OBSCUR-9BKUZB",
      profileId: "peer-a",
      displayName: "Tester 2",
      username: "tester2",
      avatarUrl: "data:image/png;base64,aaa",
      description: "Lab peer on this device",
    });
  });

  it("other on-device friend code + face bind → pubkey Add contact Exact Match", () => {
    storage = new MemoryStorage();
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: { localStorage: storage },
    });
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: storage,
    });
    writeViteSettingsResidue("peer-b", {
      ...EMPTY_VITE_SETTINGS_RESIDUE,
      displayName: "ZB Peer",
      username: "zb",
      friendCode: "OBSCUR-9BKUZB",
      boundIdentityPublicKeyHex: PEER_PUBKEY,
    });

    expect(resolveDiscoveryPeopleQuery("OBSCUR-9BKUZB", storage, {
      activeProfileId: "peer-a",
    })).toEqual({
      kind: "pubkey",
      pubkey: PEER_PUBKEY,
      via: "legacy_code",
      label: "ZB Peer",
    });
  });

  it("other on-device friend code + identity record → pubkey when bind empty", () => {
    storage = new MemoryStorage();
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: { localStorage: storage },
    });
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: storage,
    });
    writeViteSettingsResidue("peer-b", {
      ...EMPTY_VITE_SETTINGS_RESIDUE,
      displayName: "ZB Peer",
      friendCode: "OBSCUR-9BKUZB",
    });
    storage.setItem(getViteIdentityRecordStorageKey("peer-b"), JSON.stringify({
      encryptedPrivateKey: "enc",
      publicKeyHex: PEER_PUBKEY,
      username: "zb",
    } satisfies ViteIdentityRecord));

    expect(resolveDiscoveryPeopleQuery("OBSCUR-9BKUZB", storage, {
      activeProfileId: "peer-a",
    })).toEqual({
      kind: "pubkey",
      pubkey: PEER_PUBKEY,
      via: "legacy_code",
      label: "ZB Peer",
    });
  });

  it("own friend code stays local honesty · not Add-self", () => {
    storage = new MemoryStorage();
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: { localStorage: storage },
    });
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: storage,
    });
    writeViteSettingsResidue("peer-a", {
      ...EMPTY_VITE_SETTINGS_RESIDUE,
      displayName: "Me",
      friendCode: "OBSCUR-9BKUZB",
    });
    storage.setItem(getViteIdentityRecordStorageKey("peer-a"), JSON.stringify({
      encryptedPrivateKey: "enc",
      publicKeyHex: PUBKEY,
    } satisfies ViteIdentityRecord));

    expect(resolveDiscoveryPeopleQuery("OBSCUR-9BKUZB", storage, {
      activeProfileId: "peer-a",
    }).kind).toBe("local_friend_code");
  });

  it("returns vanity_unresolved when no local claim", () => {
    storage = new MemoryStorage();
    const resolve = resolveDiscoveryPeopleQuery("OBSCUR-ZZZZZZ", storage);
    expect(resolve).toEqual({
      kind: "vanity_unresolved",
      friendCode: "OBSCUR-ZZZZZZ",
    });
    expect(discoveryPeopleResolveStatus(resolve)).toContain("Share Me OB2");
  });

  it("cross-WebView device claim resolves friend code without shared localStorage", () => {
    storage = new MemoryStorage();
    resetFriendCodeDeviceClaimsForTests(storage);
    publishFriendCodeDeviceClaim({
      profileId: "profile-2",
      friendCode: "OBSCUR-9BKUZB",
      pubkey: PEER_PUBKEY,
      displayName: "ZB Peer",
    });
    expect(resolveDiscoveryPeopleQuery("OBSCUR-9BKUZB", storage, {
      activeProfileId: "default",
    })).toEqual({
      kind: "pubkey",
      pubkey: PEER_PUBKEY,
      via: "legacy_code",
      label: "ZB Peer",
    });
  });
});
