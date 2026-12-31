/**
 * AS4b vite — Plane A account-state sync via Continuity seal + local mirror + optional relay/home.
 * Named remote sync Pass · ≠ Continuity Pass · ≠ Soft L3 · no PWA import.
 */

import { ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE } from "../account-spine-sync-as4";
import { readSessionSigningKey } from "../auth/session-signing-key";
import { readViteIdentityRecord } from "../auth/vite-passphrase-device-unlock";
import type { ContinuityPorts } from "../continuity/ports";
import { resolveRemasterNostrRelayUrls } from "../private-trust/remaster-nostr-relay-urls";
import {
  fetchLatestAccountStateFromRelays,
  publishAccountStateToRelays,
} from "./account-state-relay";
import type {
  AccountSpineSyncCarrierKind,
  AccountSpineSyncPorts,
  AccountSpineSyncResult,
} from "./ports";

const HONESTY =
  "AS4b remaster account-state sync · remote sync Pass named · claimable true · relays ≠ chat · Continuity Pass invent false";

export const ACCOUNT_SPINE_SYNC_MIRROR_PREFIX = "obscur.as4b.account_state.v1";

export const getAccountSpineSyncMirrorKey = (profileId: string): string => (
  `${ACCOUNT_SPINE_SYNC_MIRROR_PREFIX}.${profileId}`
);

export type CreateViteAccountSpineSyncPortsParams = Readonly<{
  profileId: string;
  continuityPorts: ContinuityPorts;
  resolveRelayUrls?: (profileId: string) => ReadonlyArray<string>;
  resolvePrivateKeyHex?: (profileId: string) => string | null;
  readIdentityPublicKey?: (profileId: string) => string | null;
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">;
}>;

const baseResult = (
  carrier: AccountSpineSyncCarrierKind,
  patch: Omit<AccountSpineSyncResult, "carrier" | "honesty" | "claimable"> & {
    honesty?: string;
  },
): AccountSpineSyncResult => ({
  carrier,
  honesty: patch.honesty ?? HONESTY,
  claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
  ok: patch.ok,
  eventId: patch.eventId,
  homeBackupId: patch.homeBackupId,
  successCount: patch.successCount,
  totalRelays: patch.totalRelays,
  reasonCode: patch.reasonCode,
  error: patch.error,
});

export const createViteAccountSpineSyncPorts = (
  params: CreateViteAccountSpineSyncPortsParams,
): AccountSpineSyncPorts => {
  const storage = params.storage
    ?? (typeof localStorage !== "undefined" ? localStorage : null);
  const resolveRelays = params.resolveRelayUrls ?? resolveRemasterNostrRelayUrls;
  const resolveSk = params.resolvePrivateKeyHex
    ?? ((profileId: string) => readSessionSigningKey(profileId));
  const resolvePubkey = params.readIdentityPublicKey
    ?? ((profileId: string) => readViteIdentityRecord(profileId)?.publicKeyHex ?? null);

  let last: AccountSpineSyncResult | null = null;

  const writeMirror = (sealed: string): void => {
    if (!storage) {
      return;
    }
    storage.setItem(getAccountSpineSyncMirrorKey(params.profileId), sealed);
  };

  const readMirror = (): string | null => {
    if (!storage) {
      return null;
    }
    return storage.getItem(getAccountSpineSyncMirrorKey(params.profileId));
  };

  return {
    getHonesty: () => HONESTY,
    getLastResult: () => last,
    publishAccountState: async (request) => {
      const preferred = request.carrier ?? "decentralized_relay_account_state";
      const exported = await params.continuityPorts.exportSealedSnapshot({
        continuityPassphrase: request.continuityPassphrase,
        devicePassphrase: request.devicePassphrase,
      });
      if (!exported.ok || !exported.serialized) {
        last = baseResult(preferred, {
          ok: false,
          reasonCode: exported.reasonCode ?? "export_failed",
          error: exported.error ?? "Could not seal account-state",
        });
        return last;
      }
      writeMirror(exported.serialized);

      if (preferred === "local_device_mirror") {
        last = baseResult("local_device_mirror", {
          ok: true,
          eventId: `mirror-${Date.now()}`,
        });
        return last;
      }

      if (preferred === "private_home_sealed") {
        const home = await params.continuityPorts.publishSealedSnapshotToHome({
          continuityPassphrase: request.continuityPassphrase,
          devicePassphrase: request.devicePassphrase,
        });
        last = baseResult("private_home_sealed", {
          ok: home.ok,
          homeBackupId: home.homeBackupId,
          reasonCode: home.reasonCode,
          error: home.error,
        });
        return last;
      }

      const sk = (resolveSk(params.profileId) ?? "").trim().toLowerCase();
      const relays = resolveRelays(params.profileId);
      if (!sk) {
        last = baseResult("decentralized_relay_account_state", {
          ok: true,
          eventId: `mirror-${Date.now()}`,
          reasonCode: "relay_skipped_no_session_key",
          error:
            "Local mirror saved · unlock with passphrase for relay publish · claimable true · relays ≠ chat",
        });
        return last;
      }
      if (relays.length === 0) {
        last = baseResult("decentralized_relay_account_state", {
          ok: true,
          eventId: `mirror-${Date.now()}`,
          reasonCode: "relay_skipped_no_relays",
          error:
            "Local mirror saved · add relays in Settings → Obscur-Nostr · claimable true · relays ≠ chat",
        });
        return last;
      }

      const published = await publishAccountStateToRelays({
        privateKeyHex: sk,
        sealedEnvelopeJson: exported.serialized,
        relayUrls: relays,
      });
      last = baseResult("decentralized_relay_account_state", {
        ok: published.ok || Boolean(readMirror()),
        eventId: published.eventId ?? `mirror-${Date.now()}`,
        successCount: published.successCount,
        totalRelays: published.totalRelays,
        reasonCode: published.ok ? undefined : (published.error ?? "relay_partial"),
        error: published.ok
          ? undefined
          : `${published.error ?? "relay_publish_failed"} · local mirror retained · claimable true · relays ≠ chat`,
      });
      return last;
    },
    restoreAccountState: async (request) => {
      const preferred = request.carrier ?? "decentralized_relay_account_state";
      const pubkey = (
        request.publicKeyHexHint
        ?? resolvePubkey(params.profileId)
        ?? ""
      ).trim().toLowerCase();

      if (preferred === "private_home_sealed") {
        const home = await params.continuityPorts.restoreSealedSnapshotFromHome({
          continuityPassphrase: request.continuityPassphrase,
          publicKeyHexHint: pubkey || undefined,
        });
        last = baseResult("private_home_sealed", {
          ok: home.ok,
          reasonCode: home.reasonCode,
          error: home.error,
        });
        return last;
      }

      let sealed: string | null = null;
      let eventId: string | undefined;
      let carrier: AccountSpineSyncCarrierKind = "local_device_mirror";

      if (preferred === "decentralized_relay_account_state" && pubkey) {
        const relays = resolveRelays(params.profileId);
        if (relays.length > 0) {
          const fetched = await fetchLatestAccountStateFromRelays({
            publicKeyHex: pubkey,
            relayUrls: relays,
          });
          if (fetched.ok && fetched.sealedEnvelopeJson) {
            sealed = fetched.sealedEnvelopeJson;
            eventId = fetched.eventId;
            carrier = "decentralized_relay_account_state";
            writeMirror(sealed);
          }
        }
      }

      if (!sealed) {
        sealed = readMirror();
        carrier = "local_device_mirror";
      }

      if (!sealed) {
        last = baseResult(preferred, {
          ok: false,
          reasonCode: "no_backup",
          error: "No account-state on relays or local mirror · claimable true · relays ≠ chat",
        });
        return last;
      }

      const imported = await params.continuityPorts.importSealedSnapshot(sealed, {
        continuityPassphrase: request.continuityPassphrase,
      });
      last = baseResult(carrier, {
        ok: imported.ok,
        eventId,
        reasonCode: imported.reasonCode,
        error: imported.error,
      });
      return last;
    },
  };
};
