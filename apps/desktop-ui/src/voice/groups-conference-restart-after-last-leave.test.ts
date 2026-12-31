import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceRestartAfterLastLeave,
  runGroupsConferenceRestartAfterLastLeaveSoak,
} from "./groups-conference-restart-after-last-leave";

describe("groups-conference-restart-after-last-leave (R5z)", () => {
  it("refuses when no open conference to drain · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceRestartAfterLastLeave({
      ports,
      groupId: "empty",
      members: [{ memberPubkey: "aa".repeat(32) }],
    });
    expect(result.ok).toBe(false);
    expect(result.restarted).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("drains then restarts to open · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceRestartAfterLastLeave({
      ports,
      groupId: "restart-ok",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(true);
    expect(result.restarted).toBe(true);
    expect(result.room?.phase).toBe("open");
    expect((result.room?.memberPeerIds.length ?? 0) >= 2).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.restarted).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
