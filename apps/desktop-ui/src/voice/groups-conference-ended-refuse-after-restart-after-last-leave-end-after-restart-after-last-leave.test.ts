import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave,
  runGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak,
} from "./groups-conference-ended-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave";

describe("groups-conference-ended-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave (R5al)", () => {
  it("refuses when under member floor · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "short",
      members: [{ memberPubkey: "aa".repeat(32) }],
    });
    expect(result.ok).toBe(false);
    expect(result.refused).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("ended-refuses after double-restart path · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "ended-ok",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(true);
    expect(result.refused).toBe(true);
    expect(result.room?.phase).toBe("ended");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.refused).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
