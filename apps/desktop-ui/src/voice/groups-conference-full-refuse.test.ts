import { describe, expect, it } from "vitest";
import { startConferenceFromGroupMembers } from "./conference-from-group";
import { CONFERENCE_MAX_MEMBERS, createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceFullRefuse,
  runGroupsConferenceFullRefuseSoak,
} from "./groups-conference-full-refuse";

describe("groups-conference-full-refuse (R5w)", () => {
  it("refuses prove when fewer than max seated · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    startConferenceFromGroupMembers({
      ports,
      groupId: "full-short",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    const result = proveGroupsConferenceFullRefuse({
      ports,
      groupId: "full-short",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    expect(result.ok).toBe(false);
    expect(result.refused).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("fills to max then refuses overflow · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const members = [
      { memberPubkey: "aa".repeat(32) },
      { memberPubkey: "bb".repeat(32) },
      { memberPubkey: "cc".repeat(32) },
      { memberPubkey: "dd".repeat(32) },
    ];
    const result = proveGroupsConferenceFullRefuse({
      ports,
      groupId: "full-ok",
      members,
      startIfNeeded: true,
    });
    expect(result.ok).toBe(true);
    expect(result.refused).toBe(true);
    expect(result.room?.memberPeerIds.length).toBe(CONFERENCE_MAX_MEMBERS);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceFullRefuseSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.refused).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
