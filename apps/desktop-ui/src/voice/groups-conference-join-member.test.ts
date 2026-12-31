import { describe, expect, it } from "vitest";
import { startConferenceFromGroupMembers } from "./conference-from-group";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  joinGroupsConferenceMember,
  pickConferenceJoinPeerId,
  runGroupsConferenceJoinMemberSoak,
} from "./groups-conference-join-member";

describe("groups-conference-join-member (R5u)", () => {
  it("refuses when no open room · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = joinGroupsConferenceMember({
      ports,
      peerId: "cc".repeat(32),
    });
    expect(result.ok).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("refuses when peer already seated · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const host = "aa".repeat(32);
    startConferenceFromGroupMembers({
      ports,
      groupId: "join-dup",
      members: [
        { memberPubkey: host },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    const result = joinGroupsConferenceMember({ ports, peerId: host });
    expect(result.ok).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
  });

  it("joins unseated peer · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const started = startConferenceFromGroupMembers({
      ports,
      groupId: "join-ok",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    expect(started.ok).toBe(true);
    const joiner = "cc".repeat(32);
    expect(pickConferenceJoinPeerId(started.room, [joiner])).toBe(joiner);
    const result = joinGroupsConferenceMember({ ports, peerId: joiner });
    expect(result.ok).toBe(true);
    expect(result.room?.memberPeerIds.includes(joiner)).toBe(true);
    expect(result.room?.phase).toBe("open");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceJoinMemberSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
