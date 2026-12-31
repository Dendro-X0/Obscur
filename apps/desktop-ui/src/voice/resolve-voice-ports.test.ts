import { describe, expect, it } from "vitest";
import type { VoicePorts } from "./ports";
import {
  isDesktopUiWebrtcRuntimeCapable,
  readDesktopUiWebrtcVoiceOptIn,
  resolveDesktopUiVoicePorts,
} from "./resolve-voice-ports";

const stubPorts = (tag: string): VoicePorts => ({
  getStatus: () => null,
  subscribe: () => () => undefined,
  startOutgoing: async () => {
    throw new Error(tag);
  },
  acceptIncoming: async () => null,
  declineIncoming: async () => undefined,
  endCall: async () => undefined,
  getLocalStream: () => null,
  getRemoteStream: () => null,
  ingestCarrierPlaintext: () => false,
});

describe("resolveDesktopUiVoicePorts (R3c + Hub CX)", () => {
  it("defaults to lab when runtime not WebRTC-capable (CI/Node)", () => {
    const lab = stubPorts("lab");
    const webrtc = stubPorts("webrtc");
    const resolved = resolveDesktopUiVoicePorts({
      labPorts: lab,
      webrtcPorts: webrtc,
      webrtcRuntimeCapable: false,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("auto-selects webrtc when browser-capable and env unset", () => {
    const lab = stubPorts("lab");
    const webrtc = stubPorts("webrtc");
    const resolved = resolveDesktopUiVoicePorts({
      webrtcVoiceOptIn: null,
      webrtcRuntimeCapable: true,
      labPorts: lab,
      webrtcPorts: webrtc,
    });
    expect(resolved.source).toBe("webrtc");
    expect(resolved.ports).toBe(webrtc);
  });

  it("selects webrtc when opt-in and not force-lab", () => {
    const lab = stubPorts("lab");
    const webrtc = stubPorts("webrtc");
    const resolved = resolveDesktopUiVoicePorts({
      forceLabStubs: false,
      webrtcVoiceOptIn: true,
      webrtcRuntimeCapable: false,
      labPorts: lab,
      webrtcPorts: webrtc,
    });
    expect(resolved.source).toBe("webrtc");
    expect(resolved.ports).toBe(webrtc);
  });

  it("explicit WEBRTC_VOICE=0 forces lab even when capable", () => {
    const lab = stubPorts("lab");
    const webrtc = stubPorts("webrtc");
    const resolved = resolveDesktopUiVoicePorts({
      webrtcVoiceOptIn: false,
      webrtcRuntimeCapable: true,
      labPorts: lab,
      webrtcPorts: webrtc,
    });
    expect(resolved.source).toBe("lab");
  });

  it("force-lab wins over webrtc opt-in", () => {
    const lab = stubPorts("lab");
    const webrtc = stubPorts("webrtc");
    const resolved = resolveDesktopUiVoicePorts({
      forceLabStubs: true,
      webrtcVoiceOptIn: true,
      webrtcRuntimeCapable: true,
      labPorts: lab,
      webrtcPorts: webrtc,
    });
    expect(resolved.source).toBe("lab");
  });

  it("reads OBSCUR_DESKTOP_UI_WEBRTC_VOICE 1/0/unset", () => {
    expect(readDesktopUiWebrtcVoiceOptIn("1")).toBe(true);
    expect(readDesktopUiWebrtcVoiceOptIn("0")).toBe(false);
    expect(readDesktopUiWebrtcVoiceOptIn(undefined)).toBeNull();
  });

  it("detects RTCPeerConnection capability", () => {
    expect(isDesktopUiWebrtcRuntimeCapable({})).toBe(false);
    expect(isDesktopUiWebrtcRuntimeCapable({
      RTCPeerConnection: class {},
    })).toBe(true);
  });
});
