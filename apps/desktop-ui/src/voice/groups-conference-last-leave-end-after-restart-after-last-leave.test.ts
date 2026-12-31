import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeave,
  runGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveSoak,
} from "./groups-conference-last-leave-end-after-restart-after-last-leave";

describe("groups-conference-last-leave-end-after-restart-after-last-leave (R5af)", () => {
  it("refuses when under 2 members · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "short",
      members: [{ memberPubkey: "aa".repeat(32) }],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(false);
    expect(result.ended).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("restarts then last-leave ends · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeave({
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
    const result = runGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.ended).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
