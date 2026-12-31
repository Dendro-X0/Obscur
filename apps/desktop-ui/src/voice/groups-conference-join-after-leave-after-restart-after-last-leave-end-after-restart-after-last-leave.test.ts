import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave,
  runGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak,
} from "./groups-conference-join-after-leave-after-restart-after-last-leave-end-after-restart-after-last-leave";

describe("groups-conference-join-after-leave-after-restart-after-last-leave-end-after-restart-after-last-leave (R5ai)", () => {
  it("refuses when no open conference to drain · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "empty",
      members: [{ memberPubkey: "aa".repeat(32) }],
    });
    expect(result.ok).toBe(false);
    expect(result.joined).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("leaves then rejoins after double-restart path · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "join-ok",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
        { memberPubkey: "cc".repeat(32) },
      ],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(true);
    expect(result.joined).toBe(true);
    expect(result.joinedPeerId).toBeTruthy();
    expect(result.room?.phase).toBe("open");
    expect(result.room?.memberPeerIds.includes(result.joinedPeerId!)).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.joined).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
