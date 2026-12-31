/**
 * R3b — remaster media device access (extracted pattern · no PWA feature imports).
 */

export type MediaConsentKind = "microphone" | "camera";

export type MediaAccessReasonCode =
  | "permission_denied"
  | "not_found"
  | "unavailable"
  | "unsupported"
  | "failed";

export type MediaStreamRequestResult =
  | Readonly<{ ok: true; stream: MediaStream }>
  | Readonly<{ ok: false; reasonCode: MediaAccessReasonCode; errorName: string | null }>;

export const classifyMediaAccessError = (error: unknown): MediaAccessReasonCode => {
  const name = error instanceof Error ? error.name : "";
  if (name === "NotAllowedError" || name === "SecurityError") {
    return "permission_denied";
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    return "not_found";
  }
  if (name === "NotReadableError" || name === "AbortError" || name === "TrackStartError") {
    return "unavailable";
  }
  return "failed";
};

export type RequestMediaStreamFn = (params: Readonly<{
  kind: MediaConsentKind;
}>) => Promise<MediaStreamRequestResult>;

export const requestMediaStream: RequestMediaStreamFn = async ({ kind }) => {
  if (
    typeof navigator === "undefined"
    || typeof navigator.mediaDevices?.getUserMedia !== "function"
  ) {
    return { ok: false, reasonCode: "unsupported", errorName: null };
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia(
      kind === "microphone" ? { audio: true } : { video: true },
    );
    return { ok: true, stream };
  } catch (error) {
    return {
      ok: false,
      reasonCode: classifyMediaAccessError(error),
      errorName: error instanceof Error ? error.name : null,
    };
  }
};

export const stopMediaStream = (stream: MediaStream | null | undefined): void => {
  if (!stream) {
    return;
  }
  for (const track of stream.getTracks()) {
    track.stop();
  }
};

export const mergeAvStreams = (
  audioStream: MediaStream,
  videoStream: MediaStream,
): MediaStream => {
  const merged = new MediaStream();
  for (const track of audioStream.getAudioTracks()) {
    merged.addTrack(track);
  }
  for (const track of videoStream.getVideoTracks()) {
    merged.addTrack(track);
  }
  return merged;
};
