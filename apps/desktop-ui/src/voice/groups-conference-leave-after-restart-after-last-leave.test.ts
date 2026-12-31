import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceLeaveAfterRestartAfterLastLeave,
  runGroupsConferenceLeaveAfterRestartAfterLastLeaveSoak,
} from "./groups-conference-leave-after-restart-after-last-leave";

describe("groups-conference-leave-after-restart-after-last-leave (R5aa)", () => {
  it("refuses when no open conference to drain · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceLeaveAfterRestartAfterLastLeave({
      ports,
      groupId: "empty",
      members: [{ memberPubkey: "aa".repeat(32) }],
    });
    expect(result.ok).toBe(false);
    expect(result.left).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("restarts after last leave then leaves one · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceLeaveAfterRestartAfterLastLeave({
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
    expect(result.leftPeerId).toBeTruthy();
    expect(result.room?.phase).toBe("open");
    expect(result.room?.memberPeerIds.includes(result.leftPeerId!)).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceLeaveAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.left).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
