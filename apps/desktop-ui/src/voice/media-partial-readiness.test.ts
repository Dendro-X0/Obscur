import { describe, expect, it } from "vitest";
import {
  evaluateMediaPartialReadiness,
  remasterMediaPartialReadinessInput,
} from "./media-partial-readiness";

describe("media-partial-readiness R110", () => {
  it("keeps camera owed and usable unclaimable by default", () => {
    const readiness = evaluateMediaPartialReadiness(remasterMediaPartialReadinessInput());
    const camera = readiness.criteria.find((row) => row.id === "camera_usable");
    expect(camera?.state).toBe("owed");
    expect(readiness.videoUsableClaimable).toBe(false);
  });

  it("marks camera partial when device present without usable proof", () => {
    const readiness = evaluateMediaPartialReadiness(
      remasterMediaPartialReadinessInput({ hasCameraDevicePresent: true }),
    );
    const camera = readiness.criteria.find((row) => row.id === "camera_usable");
    expect(camera?.state).toBe("partial");
    expect(camera?.detail).toContain("usable Pass not claimed");
    expect(readiness.videoUsableClaimable).toBe(false);
  });

  it("marks mic_device met when mic present", () => {
    const readiness = evaluateMediaPartialReadiness(
      remasterMediaPartialReadinessInput({ hasMicDevicePresent: true }),
    );
    const mic = readiness.criteria.find((row) => row.id === "mic_device");
    expect(mic?.state).toBe("met");
    expect(readiness.videoUsableClaimable).toBe(false);
  });

  it("R5e — camera usable + surface → 1:1 video usable Pass · conference still false", () => {
    const readiness = evaluateMediaPartialReadiness(
      remasterMediaPartialReadinessInput({
        hasCameraUsable: true,
        hasCameraDevicePresent: true,
      }),
    );
    expect(readiness.videoUsableClaimable).toBe(true);
    expect(readiness.conferenceClaimable).toBe(false);
    expect(readiness.strangerHitchClaimable).toBe(false);
    expect(readiness.criteria.find((row) => row.id === "camera_usable")?.state).toBe("met");
    expect(readiness.criteria.find((row) => row.id === "video_surface")?.state).toBe("met");
    expect(readiness.honesty).toContain("1:1 video usable Pass");
    expect(readiness.honesty).toContain("conference not claimed");
  });

  it("R5f — carrier hitch → stranger hitch Pass · conference still false", () => {
    const readiness = evaluateMediaPartialReadiness(
      remasterMediaPartialReadinessInput({
        hasStrangerHitchCarrier: true,
        hasCameraUsable: true,
        hasCameraDevicePresent: true,
      }),
    );
    expect(readiness.strangerHitchClaimable).toBe(true);
    expect(readiness.conferenceClaimable).toBe(false);
    expect(readiness.criteria.find((row) => row.id === "peer_hitch_loopback")?.state).toBe("met");
    expect(readiness.honesty).toContain("stranger hitch Pass");
    expect(readiness.honesty).toContain("conference not claimed");
  });

  it("R5g — hasConference → conference Pass · SFU not implied", () => {
    const readiness = evaluateMediaPartialReadiness(
      remasterMediaPartialReadinessInput({
        hasStrangerHitchCarrier: true,
        hasCameraUsable: true,
        hasConference: true,
      }),
    );
    expect(readiness.conferenceClaimable).toBe(true);
    expect(readiness.honesty).toContain("conference Pass (small-group voice)");
  });
});
