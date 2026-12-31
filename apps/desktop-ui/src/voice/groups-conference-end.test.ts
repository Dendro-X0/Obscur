import { describe, expect, it } from "vitest";
import { startConferenceFromGroupMembers } from "./conference-from-group";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  endGroupsConference,
  runGroupsConferenceEndSoak,
} from "./groups-conference-end";

describe("groups-conference-end (R5r)", () => {
  it("refuses when no open room · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = endGroupsConference({ ports });
    expect(result.ok).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("ends open conference · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const started = startConferenceFromGroupMembers({
      ports,
      groupId: "end-me",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    expect(started.ok).toBe(true);
    const result = endGroupsConference({ ports });
    expect(result.ok).toBe(true);
    expect(result.room?.phase).toBe("ended");
    expect(result.sfuVideoClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceEndSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
