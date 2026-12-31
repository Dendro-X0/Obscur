import { describe, expect, it } from "vitest";
import { startConferenceFromGroupMembers } from "./conference-from-group";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  leaveGroupsConferenceMember,
  pickConferenceLeavePeerId,
  runGroupsConferenceLeaveMemberSoak,
} from "./groups-conference-leave-member";

describe("groups-conference-leave-member (R5t)", () => {
  it("refuses when no open room · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = leaveGroupsConferenceMember({
      ports,
      peerId: "aa".repeat(32),
    });
    expect(result.ok).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("refuses when peer not seated · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    startConferenceFromGroupMembers({
      ports,
      groupId: "leave-miss",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    const result = leaveGroupsConferenceMember({
      ports,
      peerId: "cc".repeat(32),
    });
    expect(result.ok).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
  });

  it("leaves seated peer · room stays open with ≥2 remaining · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const started = startConferenceFromGroupMembers({
      ports,
      groupId: "leave-ok",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
        { memberPubkey: "cc".repeat(32) },
      ],
    });
    expect(started.ok).toBe(true);
    const peer = pickConferenceLeavePeerId(started.room);
    expect(peer).toBeTruthy();
    const result = leaveGroupsConferenceMember({
      ports,
      peerId: peer!,
    });
    expect(result.ok).toBe(true);
    expect(result.room?.phase).toBe("open");
    expect(result.room?.memberPeerIds.includes(peer!)).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceLeaveMemberSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
