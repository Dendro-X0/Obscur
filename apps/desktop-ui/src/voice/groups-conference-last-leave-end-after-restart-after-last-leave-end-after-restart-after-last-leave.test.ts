import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave,
  runGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak,
} from "./groups-conference-last-leave-end-after-restart-after-last-leave-end-after-restart-after-last-leave";

describe("groups-conference-last-leave-end-after-restart-after-last-leave-end-after-restart-after-last-leave (R5am)", () => {
  it("refuses when under member floor · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "short",
      members: [{ memberPubkey: "aa".repeat(32) }],
    });
    expect(result.ok).toBe(false);
    expect(result.ended).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("last-leave-ends after double-restart path · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "drain-ok",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(true);
    expect(result.ended).toBe(true);
    expect(result.room?.phase).toBe("ended");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.ended).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
