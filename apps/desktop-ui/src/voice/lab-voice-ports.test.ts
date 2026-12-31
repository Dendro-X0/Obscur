import { afterEach, describe, expect, it, vi } from "vitest";
import { createLabVoicePorts } from "./lab-voice-ports";
import { shouldShowVideoCallPanes } from "./ports";

describe("lab VoicePorts (R3 / R5)", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts outgoing voice and auto-connects", async () => {
    vi.useFakeTimers();
    const ports = createLabVoicePorts({ autoConnectMs: 50 });
    const started = await ports.startOutgoing({
      peerId: "aa".repeat(32),
      peerLabel: "Alice",
    });
    expect(started.phase).toBe("ringing_outgoing");
    expect(started.callType).toBe("voice");
    expect(started.mediaMode).toBe("audio");
    expect(started.transport).toBe("lab");

    await vi.advanceTimersByTimeAsync(50);
    expect(ports.getStatus()?.phase).toBe("connecting");
    await vi.advanceTimersByTimeAsync(50);
    expect(ports.getStatus()?.phase).toBe("connected");

    await ports.endCall();
    expect(ports.getStatus()?.phase).toBe("ended");
  });

  it("starts video as lab_canvas and shows panes when connecting", async () => {
    vi.useFakeTimers();
    const ports = createLabVoicePorts({ autoConnectMs: 50 });
    const started = await ports.startOutgoing({
      peerId: "bb".repeat(32),
      peerLabel: "Bob",
      callType: "video",
    });
    expect(started.callType).toBe("video");
    expect(started.mediaMode).toBe("lab_canvas");
    expect(shouldShowVideoCallPanes(started)).toBe(false);

    await vi.advanceTimersByTimeAsync(50);
    const connecting = ports.getStatus();
    expect(connecting?.phase).toBe("connecting");
    expect(shouldShowVideoCallPanes(connecting)).toBe(true);
  });

  it("forceCameraUnavailable → voice_fallback for video", async () => {
    const ports = createLabVoicePorts({
      autoConnectMs: 0,
      forceCameraUnavailable: true,
    });
    const started = await ports.startOutgoing({
      peerId: "cc".repeat(32),
      peerLabel: "Cam",
      callType: "video",
    });
    expect(started.mediaMode).toBe("voice_fallback");
  });

  it("accepts incoming video ring", async () => {
    const ports = createLabVoicePorts({ autoConnectMs: 0 });
    ports.simulateIncoming({
      peerId: "dd".repeat(32),
      peerLabel: "Dee",
      callType: "video",
    });
    expect(ports.getStatus()?.callType).toBe("video");
    const accepted = await ports.acceptIncoming();
    expect(accepted?.phase).toBe("connecting");
    expect(shouldShowVideoCallPanes(accepted)).toBe(true);
  });
});
