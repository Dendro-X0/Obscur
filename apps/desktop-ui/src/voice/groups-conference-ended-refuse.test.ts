import { describe, expect, it } from "vitest";
import { startConferenceFromGroupMembers } from "./conference-from-group";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import { endGroupsConference } from "./groups-conference-end";
import {
  proveGroupsConferenceEndedRefuse,
  runGroupsConferenceEndedRefuseSoak,
} from "./groups-conference-ended-refuse";

describe("groups-conference-ended-refuse (R5x)", () => {
  it("refuses prove when no open conference · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceEndedRefuse({
      ports,
      groupId: "ended-empty",
      members: [{ memberPubkey: "aa".repeat(32) }],
    });
    expect(result.ok).toBe(false);
    expect(result.refused).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("ends open room then refuses join · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const members = [
      { memberPubkey: "aa".repeat(32) },
      { memberPubkey: "bb".repeat(32) },
    ];
    const result = proveGroupsConferenceEndedRefuse({
      ports,
      groupId: "ended-ok",
      members,
      startIfNeeded: true,
    });
    expect(result.ok).toBe(true);
    expect(result.refused).toBe(true);
    expect(result.room?.phase).toBe("ended");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("already-ended room refuses join · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    startConferenceFromGroupMembers({
      ports,
      groupId: "pre-ended",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    endGroupsConference({ ports });
    const result = proveGroupsConferenceEndedRefuse({
      ports,
      groupId: "pre-ended",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    expect(result.ok).toBe(true);
    expect(result.refused).toBe(true);
    expect(result.room?.phase).toBe("ended");
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceEndedRefuseSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.refused).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
