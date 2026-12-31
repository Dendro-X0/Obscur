import { describe, expect, it } from "vitest";
import { startConferenceFromGroupMembers } from "./conference-from-group";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import { endGroupsConference } from "./groups-conference-end";
import {
  restartGroupsConferenceAfterEnd,
  runGroupsConferenceRestartSoak,
} from "./groups-conference-restart";

describe("groups-conference-restart (R5s)", () => {
  it("refuses when room not ended · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = restartGroupsConferenceAfterEnd({
      ports,
      groupId: "no-end",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    expect(result.ok).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("refuses when room still open · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    startConferenceFromGroupMembers({
      ports,
      groupId: "still-open",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    const result = restartGroupsConferenceAfterEnd({
      ports,
      groupId: "still-open",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    expect(result.ok).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
  });

  it("restarts after end · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const members = [
      { memberPubkey: "aa".repeat(32) },
      { memberPubkey: "bb".repeat(32) },
    ];
    expect(startConferenceFromGroupMembers({
      ports,
      groupId: "restart-me",
      members,
    }).ok).toBe(true);
    expect(endGroupsConference({ ports }).room?.phase).toBe("ended");
    const result = restartGroupsConferenceAfterEnd({
      ports,
      groupId: "restart-me",
      members,
    });
    expect(result.ok).toBe(true);
    expect(result.room?.phase).toBe("open");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceRestartSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
