import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearOrphanCrmOnIdentityRecreate,
  PP2_CONTINUITY_PASS_INVENT,
  PP2_GA_CLAIMABLE_INVENT,
  PP2_ORPHAN_CRM_CLEAR,
  PP2_ORPHAN_STORAGE_PREFIXES,
  PP2_PASS_INVENT,
  PP2_SOFT_L3_INVENT,
  PP2_STAMP,
} from "./orphan-crm-on-identity-recreate";
import { getVitePrivateTrustStorageKey } from "../private-trust/vite-private-trust-residue";
import { PROFILES_FACE_INDEX_STORAGE_KEY } from "../profiles/profiles-face-chrome";
import {
  getViteSettingsResidueStorageKey,
  readViteSettingsResidue,
} from "../settings/vite-settings-residue";
import { getViteTrustCrmStorageKey } from "../trust/vite-trust-residue";

describe("PP2 · orphan CRM clear on identity recreate", () => {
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
        key: (index: number) => Array.from(store.keys())[index] ?? null,
        get length() {
          return store.size;
        },
      },
      dispatchEvent: vi.fn(() => true),
    });
  });

  it("pins invent false", () => {
    expect(PP2_ORPHAN_CRM_CLEAR).toBe(true);
    expect(PP2_PASS_INVENT).toBe(false);
    expect(PP2_CONTINUITY_PASS_INVENT).toBe(false);
    expect(PP2_SOFT_L3_INVENT).toBe(false);
    expect(PP2_GA_CLAIMABLE_INVENT).toBe(false);
    expect(PP2_STAMP).toBe("pp2");
    expect(PP2_ORPHAN_STORAGE_PREFIXES.length).toBeGreaterThan(5);
  });

  it("clears trust CRM and profile-scoped chat residue", async () => {
    const profileId = "default";
    window.localStorage.setItem(
      getViteTrustCrmStorageKey(profileId),
      JSON.stringify({
        edges: [{
          peerPubkey: "ab".repeat(32),
          state: "trusted",
          trustTier: null,
          updatedAtUnixMs: 1,
          displayLabel: "Bob",
        }],
        labels: { ["ab".repeat(32)]: "Bob" },
      }),
    );
    window.localStorage.setItem(
      `obscur.vite.conversation-archives.v1::${profileId}`,
      JSON.stringify(["ab".repeat(32)]),
    );
    window.localStorage.setItem(
      `obscur.desktop-ui.private-trust.lab.v1::${profileId}`,
      JSON.stringify({
        conversations: [{
          id: "ab".repeat(32),
          peerLabel: "ghost",
          preview: "stale",
          updatedAtUnixMs: 1,
        }],
        messagesByConversation: {},
      }),
    );

    const result = await clearOrphanCrmOnIdentityRecreate({
      profileId,
      previousPublicKeyHex: "cd".repeat(32),
      nextPublicKeyHex: "ef".repeat(32),
      wipeNativeProfile: async () => true,
    });

    expect(result.trustCrmCleared).toBe(true);
    expect(result.nativeWipeOk).toBe(true);
    expect(result.clearedKeys).toBeGreaterThan(0);
    const crmRaw = window.localStorage.getItem(getViteTrustCrmStorageKey(profileId));
    expect(crmRaw).toBeTruthy();
    expect(JSON.parse(crmRaw!).edges).toEqual([]);
    expect(
      window.localStorage.getItem(`obscur.vite.conversation-archives.v1::${profileId}`),
    ).toBeNull();
    const privateTrustRaw = window.localStorage.getItem(
      `obscur.desktop-ui.private-trust.lab.v1::${profileId}`,
    );
    expect(privateTrustRaw).toBeTruthy();
    expect(JSON.parse(privateTrustRaw!).conversations).toEqual([]);
  });

  it("clears Settings face + empties lab chat residue on recreate", async () => {
    const profileId = "default";
    window.localStorage.setItem(
      getViteSettingsResidueStorageKey(profileId),
      JSON.stringify({
        displayName: "Tester 1",
        username: "tester1",
        avatarUrl: "data:image/png;base64,abc",
        description: "old bio",
        friendCode: "OBSCUR-9VCU4Y",
        boundIdentityPublicKeyHex: "cd".repeat(32),
        relayList: [],
        privacySettings: {},
        uiSettings: { compact: true },
      }),
    );
    window.localStorage.setItem(
      PROFILES_FACE_INDEX_STORAGE_KEY,
      JSON.stringify({
        [profileId]: {
          displayName: "Tester 1",
          username: "tester1",
          avatarUrl: "data:image/png;base64,abc",
          updatedAtUnixMs: 1,
        },
      }),
    );
    window.localStorage.setItem(
      getVitePrivateTrustStorageKey(profileId),
      JSON.stringify({
        conversations: [{
          id: "ab".repeat(32),
          peerLabel: "ghost",
          preview: "stale",
          updatedAtUnixMs: 1,
        }],
        messagesByConversation: {
          ["ab".repeat(32)]: [{
            id: "m1",
            conversationId: "ab".repeat(32),
            body: "haunt",
            direction: "out",
            sentAtUnixMs: 1,
            deliveryStatus: "accepted",
          }],
        },
      }),
    );

    await clearOrphanCrmOnIdentityRecreate({
      profileId,
      previousPublicKeyHex: "cd".repeat(32),
      nextPublicKeyHex: "ef".repeat(32),
      wipeNativeProfile: async () => true,
    });

    const face = readViteSettingsResidue(profileId);
    expect(face.displayName).toBe("");
    expect(face.username).toBe("");
    expect(face.avatarUrl).toBe("");
    expect(face.friendCode).toBe("");
    expect(face.uiSettings.compact).toBe(true);
    const faceIndex = JSON.parse(
      window.localStorage.getItem(PROFILES_FACE_INDEX_STORAGE_KEY) || "{}",
    );
    expect(faceIndex[profileId]).toBeUndefined();
    const chatRaw = window.localStorage.getItem(getVitePrivateTrustStorageKey(profileId));
    expect(chatRaw).toBeTruthy();
    expect(JSON.parse(chatRaw!).conversations).toEqual([]);
  });
});
