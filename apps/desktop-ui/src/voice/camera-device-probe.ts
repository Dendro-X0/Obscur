/**
 * R110 / R117 — enumerate camera + mic devices for media honesty (presence only).
 * Device listed ≠ video usable Pass · ≠ conference invent.
 */

export type CameraDeviceProbeResult = Readonly<{
  videoInputCount: number;
  hasCameraDevicePresent: boolean;
}>;

export type MediaDeviceProbeResult = Readonly<{
  videoInputCount: number;
  audioInputCount: number;
  hasCameraDevicePresent: boolean;
  hasMicDevicePresent: boolean;
}>;

export type EnumerateMediaDevicesFn = () => Promise<ReadonlyArray<MediaDeviceInfo>>;

const defaultEnumerate = async (): Promise<ReadonlyArray<MediaDeviceInfo>> => {
  if (
    typeof navigator === "undefined"
    || !navigator.mediaDevices
    || typeof navigator.mediaDevices.enumerateDevices !== "function"
  ) {
    return [];
  }
  return navigator.mediaDevices.enumerateDevices();
};

export const probeMediaDevices = async (
  enumerate: EnumerateMediaDevicesFn = defaultEnumerate,
): Promise<MediaDeviceProbeResult> => {
  try {
    const devices = await enumerate();
    const videoInputCount = devices.filter((row) => row.kind === "videoinput").length;
    const audioInputCount = devices.filter((row) => row.kind === "audioinput").length;
    return {
      videoInputCount,
      audioInputCount,
      hasCameraDevicePresent: videoInputCount > 0,
      hasMicDevicePresent: audioInputCount > 0,
    };
  } catch {
    return {
      videoInputCount: 0,
      audioInputCount: 0,
      hasCameraDevicePresent: false,
      hasMicDevicePresent: false,
    };
  }
};

/** R110 — camera-only view of media device probe. */
export const probeCameraDevices = async (
  enumerate: EnumerateMediaDevicesFn = defaultEnumerate,
): Promise<CameraDeviceProbeResult> => {
  const result = await probeMediaDevices(enumerate);
  return {
    videoInputCount: result.videoInputCount,
    hasCameraDevicePresent: result.hasCameraDevicePresent,
  };
};
