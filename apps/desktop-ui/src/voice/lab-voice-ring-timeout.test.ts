import { afterEach, describe, expect, it, vi } from "vitest";
import { createLabVoicePorts } from "./lab-voice-ports";

describe("lab VoicePorts ringTimeoutMs R116", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("ends outgoing ring after timeout · Soft L3 hung-dial invent not claimed", async () => {
    vi.useFakeTimers();
    const ports = createLabVoicePorts({
      autoConnectMs: 0,
      ringTimeoutMs: 100,
    });
    await ports.startOutgoing({
      peerId: "peer1",
      peerLabel: "Peer",
    });
    expect(ports.getStatus()?.phase).toBe("ringing_outgoing");
    vi.advanceTimersByTime(100);
    expect(ports.getStatus()?.phase).toBe("ended");
    expect(ports.getStatus()?.endReason).toBe("ring_timeout");
  });
});
