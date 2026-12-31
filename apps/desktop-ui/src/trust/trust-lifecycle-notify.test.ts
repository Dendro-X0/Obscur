import { describe, expect, it } from "vitest";
import {
  TRUST_LIFECYCLE_PREFIX,
  buildTrustLifecycleAdded,
  buildTrustLifecycleBlock,
  buildTrustLifecycleCancel,
  buildTrustLifecycleGroupMemberRemove,
  decodeTrustLifecycle,
  encodeTrustLifecycle,
  resolveLifecycleCancelPeerForLocal,
} from "./trust-lifecycle-notify";

describe("trust-lifecycle-notify (R9a)", () => {
  it("encodes and decodes connection_cancel", () => {
    const payload = buildTrustLifecycleCancel({
      fromPubkey: "aa".repeat(32),
      toPubkey: "bb".repeat(32),
    });
    const raw = encodeTrustLifecycle(payload);
    expect(raw.startsWith(TRUST_LIFECYCLE_PREFIX)).toBe(true);
    const decoded = decodeTrustLifecycle(raw);
    expect(decoded?.kind).toBe("connection_cancel");
    expect(decoded?.fromPubkey).toBe("aa".repeat(32));
    expect(resolveLifecycleCancelPeerForLocal({
      payload: decoded!,
      localPubkey: "bb".repeat(32),
    })).toBe("aa".repeat(32));
    expect(resolveLifecycleCancelPeerForLocal({
      payload: decoded!,
      localPubkey: "aa".repeat(32),
    })).toBeNull();
  });

  it("encodes block · added · group_member_remove", () => {
    expect(decodeTrustLifecycle(encodeTrustLifecycle(buildTrustLifecycleBlock({
      fromPubkey: "aa".repeat(32),
      toPubkey: "bb".repeat(32),
    })))?.kind).toBe("connection_block");
    expect(decodeTrustLifecycle(encodeTrustLifecycle(buildTrustLifecycleAdded({
      fromPubkey: "aa".repeat(32),
      toPubkey: "bb".repeat(32),
    })))?.kind).toBe("connection_added");
    const group = decodeTrustLifecycle(encodeTrustLifecycle(buildTrustLifecycleGroupMemberRemove({
      fromPubkey: "aa".repeat(32),
      toPubkey: "bb".repeat(32),
      groupId: "room-1",
    })));
    expect(group?.kind).toBe("group_member_remove");
    expect(group?.groupId).toBe("room-1");
  });

  it("refuses chat bodies", () => {
    expect(decodeTrustLifecycle("please remove me")).toBeNull();
  });
});

