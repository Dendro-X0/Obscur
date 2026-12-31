import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Passphrase } from "@dweb/crypto/passphrase";
import {
  createVitePassphraseIdentity,
  readViteIdentityRecord,
} from "./auth/vite-passphrase-device-unlock";
import { createLabPrivateTrustHomePorts } from "./private-trust/lab-private-trust-ports";
import {
  readVitePrivateDcSession,
  writeVitePrivateDcSession,
} from "./private-trust/vite-private-dc-session";
import { createLabQuarantinePorts } from "./quarantine";
import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "./settings/vite-settings-residue";
import { createLabTrustPorts } from "./trust/lab-trust-ports";

/**
 * M1e L1 — stranger journey (headless remaster ports).
 * create → configure home → Trust invite → send → quarantine.
 * ≠ Soft L3 Fixed · ≠ packaged CDP Pass · ≠ Continuity Pass.
 */

describe("M1e stranger journey (L1 headless)", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    const listeners = new Map<string, Set<EventListenerOrEventListenerObject>>();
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
      // Lab home registers residue-changed listeners (PP2 flush) — stub must host them.
      addEventListener: (type: string, listener: EventListenerOrEventListenerObject) => {
        const bucket = listeners.get(type) ?? new Set();
        bucket.add(listener);
        listeners.set(type, bucket);
      },
      removeEventListener: (type: string, listener: EventListenerOrEventListenerObject) => {
        listeners.get(type)?.delete(listener);
      },
      dispatchEvent: (event: Event) => {
        const bucket = listeners.get(event.type);
        if (!bucket) return true;
        for (const listener of bucket) {
          if (typeof listener === "function") listener(event);
          else listener.handleEvent(event);
        }
        return true;
      },
    });
  });

  it("runs create → home → trust invite → send → quarantine", async () => {
    const alicePass = "stranger-alice-pass" as Passphrase;
    const alice = await createVitePassphraseIdentity({
      profileId: "stranger-alice",
      passphrase: alicePass,
      username: "alice",
    });
    expect(readViteIdentityRecord("stranger-alice")?.publicKeyHex).toBe(alice.publicKeyHex);

    writeVitePrivateDcSession("stranger-alice", { baseUrl: "http://127.0.0.1:8791" });
    expect(readVitePrivateDcSession("stranger-alice")?.baseUrl).toBe("http://127.0.0.1:8791");

    writeViteSettingsResidue("stranger-alice", {
      displayName: "Alice Stranger",
      username: "",
      avatarUrl: "",
      description: "",
      friendCode: "",
      relayList: [],
      privacySettings: { hideReadReceipts: true },
      uiSettings: { compact: false },
    });
    expect(readViteSettingsResidue("stranger-alice").displayName).toBe("Alice Stranger");

    const bobPubkey = "bb".repeat(32);
    const aliceTrust = createLabTrustPorts({ selfPubkey: alice.publicKeyHex });
    const bobTrust = createLabTrustPorts({ selfPubkey: bobPubkey });

    const invited = await aliceTrust.sendTrustRequest(bobPubkey);
    expect(invited.edge.state).toBe("pending");
    expect(invited.plaintext).toMatch(/^obscur\.trust\.invite\.v1:/);

    const ingested = await bobTrust.ingestTrustInvitePlaintext?.(invited.plaintext!);
    expect(ingested?.edge.state).toBe("pending");
    expect(ingested?.edge.peerPubkey).toBe(alice.publicKeyHex.toLowerCase());

    const accepted = await bobTrust.acceptTrustInvite(alice.publicKeyHex);
    expect(accepted.edge.state).toBe("trusted");

    await aliceTrust.acceptTrustInvite(bobPubkey);
    expect((await aliceTrust.listEdges()).find((e) => e.peerPubkey === bobPubkey)?.state)
      .toBe("trusted");

    const home = createLabPrivateTrustHomePorts({ preferPrivateDc: true });
    home.ensurePeerConversation?.(bobPubkey);
    expect(home.resolveProtocolId()).toBe("private_dc");
    const conversations = await home.listConversations();
    expect(conversations.some((row) => row.id === bobPubkey)).toBe(true);

    const sent = await home.sendDm({
      conversationId: bobPubkey,
      body: "hello stranger path",
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);
    expect(sent.deliveryStatus).toBe("accepted");

    const quarantine = createLabQuarantinePorts({ profileId: "stranger-alice" });
    const png = await quarantine.attachBytes({
      fileName: "hello.png",
      mimeType: "image/png",
      bytes: new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    });
    expect(png.ok).toBe(true);
    if (png.ok) {
      expect(png.item.contentAvailabilityState).toBe("available");
    }
    const exe = await quarantine.attachBytes({
      fileName: "trap.exe",
      mimeType: "application/octet-stream",
      bytes: new Uint8Array([1, 2, 3]),
    });
    expect(exe.ok).toBe(true);
    if (exe.ok) {
      expect(exe.item.contentAvailabilityState).toBe("quarantined");
      expect(await quarantine.createPreviewObjectUrl(exe.item.id)).toEqual({
        ok: false,
        reason: "preview_denied",
      });
    }
  }, 60_000);
});
