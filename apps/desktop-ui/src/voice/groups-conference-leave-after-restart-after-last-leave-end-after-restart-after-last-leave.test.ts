import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave,
  runGroupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak,
} from "./groups-conference-leave-after-restart-after-last-leave-end-after-restart-after-last-leave";

describe("groups-conference-leave-after-restart-after-last-leave-end-after-restart-after-last-leave (R5ah)", () => {
  it("refuses when under 3 members · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "short",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(false);
    expect(result.left).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("double-restarts then leaves one · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "leave-ok",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
        { memberPubkey: "cc".repeat(32) },
      ],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(true);
    expect(result.left).toBe(true);
    expect(result.room?.phase).toBe("open");
    expect(result.leftPeerId).toBeTruthy();
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.left).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
