import { describe, expect, it } from "vitest";
import { CONFERENCE_MAX_MEMBERS, createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  proveGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave,
  runGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak,
} from "./groups-conference-full-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave";

describe("groups-conference-full-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave (R5ak)", () => {
  it("refuses when under capacity · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports,
      groupId: "short",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
        { memberPubkey: "cc".repeat(32) },
      ],
    });
    expect(result.ok).toBe(false);
    expect(result.refused).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("full-refuses after double-restart path · Pass flags false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = proveGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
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
    expect(result.room?.memberPeerIds.length).toBe(CONFERENCE_MAX_MEMBERS);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", () => {
    const result = runGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.refused).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
