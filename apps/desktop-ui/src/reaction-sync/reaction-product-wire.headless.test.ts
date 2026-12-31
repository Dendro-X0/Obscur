/**
 * Headless product-wire reaction proof — Gate B before Soft client.
 * Mirrors App: attachTrustedPeerReactionCarrier + remasterDmCarrier (Tauri-shaped).
 * Soft L3 invent false · reaction sync Pass invent false · ≠ readyForNativeOnlineSync.
 */

import { describe, expect, it } from "vitest";
import { composeDmCarriers } from "../private-trust/compose-dm-carrier";
import { MESSAGE_REACTION_EMOJI } from "../private-trust/chrome/message-reaction-emoji";
import { decodeReactionWireV1 } from "../private-trust/reaction-wire-v1";
import { createTauriEventDmCarrier } from "../private-trust/tauri-event-dm-carrier";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import { isTrustedContactForDial, normalizePeerPubkey } from "../trust/ports";
import { attachTrustedPeerReactionCarrier } from "./attach-trusted-peer-reaction-carrier";
import {
  createLabReactionSyncPorts,
  resetLabReactionSyncBus,
} from "./lab-reaction-sync-ports";

const LAB_BOOT = "11".repeat(32);
const PUBKEY_A = "a8".repeat(32);
const PUBKEY_B = "b8".repeat(32);

const tick = async (): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 0));
};

const waitFor = async (
  predicate: () => boolean | Promise<boolean>,
  timeoutMs = 2_000,
): Promise<void> => {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (await predicate()) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  throw new Error("waitFor timeout");
};

const createSharedTauriEventApi = () => {
  const handlers = new Set<(event: { payload: unknown }) => void>();
  return {
    emit: async (_event: string, payload?: unknown) => {
      for (const handler of [...handlers]) {
        handler({ payload });
      }
    },
    listen: async (
      _event: string,
      handler: (event: { payload: unknown }) => void,
    ) => {
      handlers.add(handler);
      return () => {
        handlers.delete(handler);
      };
    },
  };
};

describe("reaction product wire (headless · before Soft client)", () => {
  it("no dial trust · reaction stays local bus · carrier silent", async () => {
    resetLabReactionSyncBus();
    const emoji = MESSAGE_REACTION_EMOJI[0]!;
    const messageId = "react-pw-no-dial";
    const eventApi = createSharedTauriEventApi();
    const carrierA = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    const carrierB = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    expect(await carrierA.whenReady?.(2_000)).toBe(true);

    const trustA = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_A,
      profileId: "react-pw-a",
    });
    expect(isTrustedContactForDial(
      (await trustA.listEdges()).find((e) => e.peerPubkey === PUBKEY_B)?.state,
    )).toBe(false);

    const portsA = attachTrustedPeerReactionCarrier({
      ports: createLabReactionSyncPorts(),
      carrier: carrierA,
      resolveSelfPeerId: () => PUBKEY_A,
      resolvePeerTrustState: async (peerId) => {
        const edges = await trustA.listEdges();
        return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
          ?.state ?? null;
      },
    });

    let bSaw = 0;
    const unsub = carrierB.subscribe((message) => {
      if (decodeReactionWireV1(message.body)) {
        bSaw += 1;
      }
    });

    try {
      await portsA.publishReaction({
        profileId: PUBKEY_A,
        messageId,
        emoji,
        active: true,
        conversationId: PUBKEY_B,
      });
      await tick();
      expect((await portsA.hydrateReactions(PUBKEY_A, messageId))[emoji]).toBe(1);
      expect(bSaw).toBe(0);
    } finally {
      unsub();
      carrierA.close();
      carrierB.close();
    }
  });

  it("mutual Accept · Tauri bus · A react → B rebuilds after bus clear", async () => {
    resetLabReactionSyncBus();
    const emoji = MESSAGE_REACTION_EMOJI[0]!;
    const messageId = "react-pw-mutual";
    const eventApi = createSharedTauriEventApi();
    const carrierA = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    const carrierB = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    expect(await carrierA.whenReady?.(2_000)).toBe(true);
    expect(await carrierB.whenReady?.(2_000)).toBe(true);

    const trustA = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_A,
      profileId: "react-pw-mutual-a",
    });
    const trustB = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_B,
      profileId: "react-pw-mutual-b",
    });
    const request = await trustA.sendTrustRequest(PUBKEY_B);
    await trustB.ingestTrustInvitePlaintext?.(request.plaintext!);
    const accept = await trustB.acceptTrustInvite(PUBKEY_A);
    await trustA.ingestTrustInvitePlaintext?.(accept.plaintext!);
    expect(isTrustedContactForDial(
      (await trustA.listEdges()).find((e) => e.peerPubkey === PUBKEY_B)?.state,
    )).toBe(true);

    const portsA = attachTrustedPeerReactionCarrier({
      ports: createLabReactionSyncPorts(),
      carrier: carrierA,
      resolveSelfPeerId: () => PUBKEY_A,
      resolvePeerTrustState: async (peerId) => {
        const edges = await trustA.listEdges();
        return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
          ?.state ?? null;
      },
    });

    let capturedWire: string | null = null;
    const unsub = carrierB.subscribe((message) => {
      if (decodeReactionWireV1(message.body)) {
        capturedWire = message.body;
      }
    });

    try {
      await portsA.publishReaction({
        profileId: PUBKEY_A,
        messageId,
        emoji,
        active: true,
        conversationId: PUBKEY_B,
      });
      await waitFor(() => capturedWire !== null);

      resetLabReactionSyncBus();
      const portsB = createLabReactionSyncPorts();
      expect((await portsB.hydrateReactions(PUBKEY_B, messageId))[emoji] ?? 0).toBe(0);

      const decoded = decodeReactionWireV1(capturedWire!);
      expect(decoded).not.toBeNull();
      await portsB.publishReaction({
        profileId: PUBKEY_A,
        messageId: decoded!.messageId,
        emoji: decoded!.emoji,
        active: decoded!.active,
      });
      expect((await portsB.hydrateReactions(PUBKEY_B, messageId))[emoji]).toBe(1);
    } finally {
      unsub();
      carrierA.close();
      carrierB.close();
    }
  });
});
