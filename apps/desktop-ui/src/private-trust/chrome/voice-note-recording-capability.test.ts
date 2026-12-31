/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  extensionForVoiceNoteMime,
  getVoiceNoteRecordingCapability,
  voiceNoteRecordingCapabilityInternals,
} from "./voice-note-recording-capability";

const defineMediaRecorder = (options: Readonly<{
  installed: boolean;
  supportedMimeTypes?: ReadonlyArray<string>;
}>) => {
  if (!options.installed) {
    Object.defineProperty(window, "MediaRecorder", {
      configurable: true,
      writable: true,
      value: undefined,
    });
    return;
  }
  class FakeMediaRecorder {
    static isTypeSupported(mimeType: string): boolean {
      return (options.supportedMimeTypes ?? []).includes(mimeType);
    }
  }
  Object.defineProperty(window, "MediaRecorder", {
    configurable: true,
    writable: true,
    value: FakeMediaRecorder,
  });
};

describe("voice-note-recording-capability", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("maps mime extensions", () => {
    expect(extensionForVoiceNoteMime("audio/ogg;codecs=opus")).toBe("ogg");
    expect(extensionForVoiceNoteMime("audio/mp4")).toBe("m4a");
    expect(extensionForVoiceNoteMime("audio/webm")).toBe("webm");
  });

  it("returns media_recorder_unavailable when constructor missing", () => {
    vi.stubGlobal("isSecureContext", true);
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { getUserMedia: vi.fn() },
    });
    defineMediaRecorder({ installed: false });
    const capability = getVoiceNoteRecordingCapability();
    expect(capability.supported).toBe(false);
    expect(capability.reasonCode).toBe("media_recorder_unavailable");
    expect(capability.hasMediaRecorder).toBe(false);
  });

  it("returns supported when mime and media devices exist", () => {
    vi.stubGlobal("isSecureContext", true);
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { getUserMedia: vi.fn() },
    });
    defineMediaRecorder({
      installed: true,
      supportedMimeTypes: [...voiceNoteRecordingCapabilityInternals.PREFERRED_AUDIO_MIME_TYPES],
    });
    const capability = getVoiceNoteRecordingCapability();
    expect(capability.supported).toBe(true);
    expect(capability.reasonCode).toBe("supported");
    expect(capability.preferredMimeType).toBe("audio/webm;codecs=opus");
  });
});
