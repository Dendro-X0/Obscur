/**
 * AS4b lab — in-memory Plane A account-state round-trip.
 * Named remote sync Pass · ≠ Continuity Pass · ≠ chat protocol · lab stub ≠ native online invent.
 */

import { ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE } from "../account-spine-sync-as4";
import type {
  AccountSpineSyncPorts,
  AccountSpineSyncResult,
} from "./ports";

const HONESTY =
  "AS4b lab memory · account-state round-trip · claimable true · ≠ Continuity Pass · ≠ chat protocol · ≠ Soft L3";

export const createLabAccountSpineSyncPorts = (): AccountSpineSyncPorts => {
  let sealed: string | null = null;
  let last: AccountSpineSyncResult | null = null;

  return {
    getHonesty: () => HONESTY,
    getLastResult: () => last,
    publishAccountState: async (request) => {
      const passphrase = request.continuityPassphrase.trim();
      if (!passphrase) {
        last = {
          ok: false,
          carrier: "lab_memory",
          honesty: HONESTY,
          claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
          reasonCode: "missing_passphrase",
          error: "Continuity passphrase required",
        };
        return last;
      }
      sealed = JSON.stringify({
        format: "obscur-as4b-lab-v1",
        atUnixMs: Date.now(),
        passphraseHintLen: passphrase.length,
        payload: `lab-sealed:${passphrase.length}:${Date.now()}`,
      });
      last = {
        ok: true,
        carrier: "lab_memory",
        honesty: HONESTY,
        claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
        eventId: `lab-${Date.now()}`,
      };
      return last;
    },
    restoreAccountState: async (request) => {
      const passphrase = request.continuityPassphrase.trim();
      if (!passphrase) {
        last = {
          ok: false,
          carrier: "lab_memory",
          honesty: HONESTY,
          claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
          reasonCode: "missing_passphrase",
          error: "Continuity passphrase required",
        };
        return last;
      }
      if (!sealed) {
        last = {
          ok: false,
          carrier: "lab_memory",
          honesty: HONESTY,
          claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
          reasonCode: "no_backup",
          error: "No lab account-state published yet",
        };
        return last;
      }
      try {
        const parsed = JSON.parse(sealed) as { passphraseHintLen?: number };
        if (parsed.passphraseHintLen !== passphrase.length) {
          last = {
            ok: false,
            carrier: "lab_memory",
            honesty: HONESTY,
            claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
            reasonCode: "passphrase_mismatch",
            error: "Lab passphrase length mismatch (lab stub)",
          };
          return last;
        }
      } catch {
        last = {
          ok: false,
          carrier: "lab_memory",
          honesty: HONESTY,
          claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
          reasonCode: "corrupt",
          error: "Lab sealed payload corrupt",
        };
        return last;
      }
      last = {
        ok: true,
        carrier: "lab_memory",
        honesty: HONESTY,
        claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
      };
      return last;
    },
  };
};
