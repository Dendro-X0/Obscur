import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import {
  runGroupsConferenceSfuAttachSoak,
  startConferenceFromGroupWithSfuVideo,
} from "./conference-from-group-sfu";
import { createLabSfuPorts } from "./sfu-ports";

describe("conference-from-group-sfu (R5o)", () => {
  it("refuses fewer than two members · claimable false", () => {
    const ports = createLabConferenceRoomPorts();
    const result = startConferenceFromGroupWithSfuVideo({
      ports,
      groupId: "g1",
      members: [{ memberPubkey: "aa".repeat(32) }],
    });
    expect(result.ok).toBe(false);
    expect(result.sfuAttachOk).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.videoSessionReady).toBe(false);
  });

  it("chains conference start → SFU attach · Pass stays false", () => {
    const ports = createLabConferenceRoomPorts();
    const sfu = createLabSfuPorts({ operatorUrl: "https://sfu.lab.local" });
    const result = startConferenceFromGroupWithSfuVideo({
      ports,
      sfu,
      groupId: "g-sfu",
      members: [
        { memberPubkey: "aa".repeat(32) },
        { memberPubkey: "bb".repeat(32) },
      ],
    });
    expect(result.ok).toBe(true);
    expect(result.sfuAttachOk).toBe(true);
    expect(result.videoSessionReady).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
    expect(result.detail).toContain("sfuVideoClaimable false");
  });

  it("soak lands videoSessionReady · claimable false", () => {
    const result = runGroupsConferenceSfuAttachSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.videoSessionReady).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
  });
});
