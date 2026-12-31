import { describe, expect, it } from "vitest";
import { CONFERENCE_MAX_MEMBERS, createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceFullRefuseAfterRestartAfterLastLeave,
  runGroupsConferenceFullRefuseAfterRestartAfterLastLeaveSoak,
} from "./groups-conference-full-refuse-after-restart-after-last-leave";

describe("groups-conference-full-refuse-after-restart-after-last-leave (R5ad)", () => {
  it("refuses when under max members · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceFullRefuseAfterRestartAfterLastLeave({
      ports,
      groupId: "short",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(false);
    expect(result.refused).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("restarts then refuses overflow · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceFullRefuseAfterRestartAfterLastLeave({
      ports,
      groupId: "full-ok",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
        { memberPubkey: "cc".repeat(32) },
        { memberPubkey: "dd".repeat(32) },
      ],
      startIfNeeded: true,
    });
    expect(result.ok).toBe(true);
    expect(result.refused).toBe(true);
    expect(result.room?.phase).toBe("open");
    expect(result.room?.memberPeerIds.length).toBe(CONFERENCE_MAX_MEMBERS);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceFullRefuseAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.refused).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
