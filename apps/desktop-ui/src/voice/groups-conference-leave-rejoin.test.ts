import { describe, expect, it } from "vitest";
import { startConferenceFromGroupMembers } from "./conference-from-group";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import { pickConferenceLeavePeerId } from "./groups-conference-leave-member";
import {
  leaveRejoinGroupsConferenceMember,
  runGroupsConferenceLeaveRejoinSoak,
} from "./groups-conference-leave-rejoin";

describe("groups-conference-leave-rejoin (R5v)", () => {
  it("refuses when no open room · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = leaveRejoinGroupsConferenceMember({
      ports,
      peerId: "cc".repeat(32),
    });
    expect(result.ok).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("leave then rejoin same peer · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const started = startConferenceFromGroupMembers({
      ports,
      groupId: "rejoin-ok",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
        { memberPubkey: "cc".repeat(32) },
      ],
    });
    expect(started.ok).toBe(true);
    const peerId = pickConferenceLeavePeerId(started.room);
    expect(peerId).toBeTruthy();
    const result = leaveRejoinGroupsConferenceMember({ ports, peerId: peerId! });
    expect(result.ok).toBe(true);
    expect(result.room?.phase).toBe("open");
    expect(result.room?.memberPeerIds.includes(peerId!)).toBe(true);
    expect(result.room?.memberPeerIds.length).toBe(3);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceLeaveRejoinSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
