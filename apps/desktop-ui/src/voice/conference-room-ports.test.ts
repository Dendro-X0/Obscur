import { describe, expect, it } from "vitest";
import {
  CONFERENCE_MAX_MEMBERS,
  conferenceClaimableFromRoom,
  createLabConferenceRoomPorts,
} from "./conference-room-ports";

describe("R5g conference room ports", () => {
  it("creates room · joins to 3 · mesh flag → claimable · rejects N>4", () => {
    const ports = createLabConferenceRoomPorts();
    ports.createRoom({ roomId: "r1", hostPeerId: "aa".repeat(32) });
    ports.join({ peerId: "bb".repeat(32) });
    ports.join({ peerId: "cc".repeat(32) });
    expect(ports.getStatus()?.memberPeerIds).toHaveLength(3);
    expect(conferenceClaimableFromRoom(ports.getStatus())).toBe(false);
    ports.setMediaMeshOk(true);
    expect(conferenceClaimableFromRoom(ports.getStatus())).toBe(true);

    ports.join({ peerId: "dd".repeat(32) });
    expect(ports.getStatus()?.memberPeerIds).toHaveLength(CONFERENCE_MAX_MEMBERS);
    expect(() => ports.join({ peerId: "ee".repeat(32) })).toThrow(/full/);
  });

  it("refuses mesh ok before three members", () => {
    const ports = createLabConferenceRoomPorts();
    ports.createRoom({ roomId: "r2", hostPeerId: "aa".repeat(32) });
    ports.join({ peerId: "bb".repeat(32) });
    expect(() => ports.setMediaMeshOk(true)).toThrow(/three/);
  });
});
