import { describe, expect, it } from "vitest";
import { createLabVoicePorts } from "./lab-voice-ports";

describe("lab VoicePorts endReason R119", () => {
  it("sets user_ended on endCall", async () => {
    const ports = createLabVoicePorts({ autoConnectMs: 0 });
    await ports.startOutgoing({ peerId: "p", peerLabel: "P" });
    await ports.endCall();
    expect(ports.getStatus()?.phase).toBe("ended");
    expect(ports.getStatus()?.endReason).toBe("user_ended");
  });

  it("sets declined on declineIncoming", async () => {
    const ports = createLabVoicePorts({ autoConnectMs: 0 });
    ports.simulateIncoming({ peerId: "p", peerLabel: "P" });
    await ports.declineIncoming();
    expect(ports.getStatus()?.phase).toBe("ended");
    expect(ports.getStatus()?.endReason).toBe("declined");
  });
});
