import { describe, expect, it } from "vitest";
import { createLabConferenceRoomPorts } from "./conference-room-ports";
import { createLabSfuPorts } from "./sfu-ports";
import {
  attachConferencePeersToSfuVideo,
  runConferenceSfuVideoWireSoak,
} from "./conference-sfu-video-wire";

describe("conference-sfu-video-wire (R5n)", () => {
  it("refuses attach when conference has one member", () => {
    const conference = createLabConferenceRoomPorts();
    conference.createRoom({ roomId: "solo", hostPeerId: "aa".repeat(32) });
    const result = attachConferencePeersToSfuVideo({
      conference,
      sfu: createLabSfuPorts({ operatorUrl: "https://sfu.lab.local" }),
    });
    expect(result.ok).toBe(false);
    expect(result.sfuVideoClaimable).toBe(false);
  });

  it("soak lands videoSessionReady · claimable false", () => {
    const result = runConferenceSfuVideoWireSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.videoSessionReady).toBe(true);
    expect(result.sfuVideoClaimable).toBe(false);
  });
});
