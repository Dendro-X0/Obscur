import { describe, expect, it } from "vitest";
import { createLabVoicePorts } from "./lab-voice-ports";

describe("lab VoicePorts local mute R109/R112", () => {
  it("toggles local audio and video mute flags", async () => {
    const ports = createLabVoicePorts({ autoConnectMs: 0 });
    await ports.startOutgoing({
      peerId: "peer1",
      peerLabel: "Peer",
      callType: "video",
    });
    expect(ports.getStatus()?.localAudioMuted).toBe(false);
    expect(ports.getStatus()?.localVideoMuted).toBe(false);

    ports.setLocalAudioMuted(true);
    expect(ports.getStatus()?.localAudioMuted).toBe(true);

    ports.setLocalVideoMuted(true);
    expect(ports.getStatus()?.localVideoMuted).toBe(true);

    ports.setLocalAudioMuted(false);
    ports.setLocalVideoMuted(false);
    expect(ports.getStatus()?.localAudioMuted).toBe(false);
    expect(ports.getStatus()?.localVideoMuted).toBe(false);
  });
});
