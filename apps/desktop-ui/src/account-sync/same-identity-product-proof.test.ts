import { describe, expect, it } from "vitest";
import {
  ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
} from "../account-spine-sync-as4";
import { runSameIdentityProductProof } from "./same-identity-product-proof";

describe("same-identity dual-device product proof", () => {
  it(
    "Continuity sealed A→B then AS4b fetch for restored pubkey · remote sync Pass named",
    async () => {
      const result = await runSameIdentityProductProof();
      expect(result.ok).toBe(true);
      expect(result.sameIdentityProductProof).toBe(true);
      expect(result.claimable).toBe(true);
      expect(result.remoteSyncPassInvent).toBe(false);
      expect(result.continuityPassInvent).toBe(false);
      expect(result.matrix.pubkeyRestoredOnB).toBe(true);
      expect(result.matrix.sealedRoundTrip).toBe(true);
      expect(ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE).toBe(true);
    },
    30_000,
  );
});
