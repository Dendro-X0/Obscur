import { describe, expect, it } from "vitest";
import { startConferenceFromGroupMembers } from "./conference-from-group";
import { createLabConferenceRoomPorts } from "./conference-room-ports";

describe("R5i startConferenceFromGroupMembers", () => {
  it("refuses fewer than two members", () => {
    const ports = createLabConferenceRoomPorts();
    const result = startConferenceFromGroupMembers({
      ports,
      groupId: "g1",
      members: [{ memberPubkey: "aa".repeat(32) }],
    });
    expect(result.ok).toBe(false);
    expect(result.detail).toContain("≥2");
  });

  it("seats up to 4 · marks mesh → claimable · SFU honesty", () => {
    const ports = createLabConferenceRoomPorts();
    const result = startConferenceFromGroupMembers({
      ports,
      groupId: "g-mesh",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
        { memberPubkey: "cc".repeat(32) },
        { memberPubkey: "dd".repeat(32) },
        { memberPubkey: "ee".repeat(32) },
      ],
      markMeshOk: true,
    });
    expect(result.ok).toBe(true);
    expect(result.room?.memberPeerIds).toHaveLength(4);
    expect(result.conferenceClaimable).toBe(true);
    expect(result.detail).toContain("Conference Pass");
    expect(result.detail).toContain("SFU video not claimed");
    expect(result.detail).toContain("multiparty sync Pass");
  });
});
