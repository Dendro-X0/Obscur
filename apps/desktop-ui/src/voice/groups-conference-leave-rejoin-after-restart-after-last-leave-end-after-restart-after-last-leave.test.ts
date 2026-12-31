import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave,
  runGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak,
} from "./groups-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave";

describe("groups-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave (R5aj)", () => {
  it("refuses when no open conference to drain · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "empty",
      members: [{ memberPubkey: "aa".repeat(32) }],
    });
    expect(result.ok).toBe(false);
    expect(result.cycled).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("leave→rejoin after double-restart path · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "rejoin-ok",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
        { memberPubkey: "cc".repeat(32) },
      ],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(true);
    expect(result.cycled).toBe(true);
    expect(result.peerId).toBeTruthy();
    expect(result.room?.phase).toBe("open");
    expect(result.room?.memberPeerIds.includes(result.peerId!)).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.cycled).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
