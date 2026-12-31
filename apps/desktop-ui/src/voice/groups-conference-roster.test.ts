import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceRoster,
  runGroupsConferenceRosterSoak,
} from "./groups-conference-roster";

describe("groups-conference-roster (R5q)", () => {
  it("refuses fewer than 2 members · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceRoster({
      ports,
      groupId: "solo",
      members: [{ memberPubkey: "aa".repeat(32) }],
    });
    expect(result.ok).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("proves roster after start · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const members = [
      { memberPubkey: "aa".repeat(32) },
      { memberPubkey: "bb".repeat(32) },
      { memberPubkey: "cc".repeat(32) },
    ];
    const result = proveGroupsConferenceRoster({
      ports,
      groupId: "r5q-room",
      members,
    });
    expect(result.ok).toBe(true);
    expect(result.seatedCount).toBe(3);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceRosterSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
