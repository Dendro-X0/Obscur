import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave,
  runGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak,
} from "./groups-conference-restart-after-last-leave-end-after-restart-after-last-leave";

describe("groups-conference-restart-after-last-leave-end-after-restart-after-last-leave (R5ag)", () => {
  it("refuses when under 2 members · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "short",
      members: [{ memberPubkey: "aa".repeat(32) }],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(false);
    expect(result.restarted).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("drains twice then restarts · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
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
    const result = runGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.restarted).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
