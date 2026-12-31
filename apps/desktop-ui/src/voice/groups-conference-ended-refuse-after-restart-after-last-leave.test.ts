import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeave,
  runGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveSoak,
} from "./groups-conference-ended-refuse-after-restart-after-last-leave";

describe("groups-conference-ended-refuse-after-restart-after-last-leave (R5ae)", () => {
  it("refuses when under 2 members · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeave({
      ports,
      groupId: "short",
      members: [{ memberPubkey: "aa".repeat(32) }],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(false);
    expect(result.refused).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("restarts then ends and refuses join · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeave({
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
    const result = runGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.refused).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
