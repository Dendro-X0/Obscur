import { describe, expect, it } from "vitest";
import { INBOUND_MEDIA_DEFAULT_MAX_BYTES } from "./inbound-media-policy";
import {
  PROFILE_QUARANTINE_PARENT_DIR,
  PROFILE_QUARANTINE_SUBDIR,
  buildProfileQuarantineRelativePath,
  planInboundMediaWrite,
  relativePathBelongsToProfileQuarantine,
} from "./inbound-media-quarantine";

describe("K9 remaster quarantine kernel pin", () => {
  it("pins maxBytes and path constants to libobscur::quarantine fixtures", () => {
    // libobscur::quarantine::INBOUND_MEDIA_DEFAULT_MAX_BYTES = 50 * 1024 * 1024
    expect(INBOUND_MEDIA_DEFAULT_MAX_BYTES).toBe(50 * 1024 * 1024);
    // libobscur::quarantine::PROFILE_QUARANTINE_PARENT_DIR / SUBDIR
    expect(PROFILE_QUARANTINE_PARENT_DIR).toBe("profiles");
    expect(PROFILE_QUARANTINE_SUBDIR).toBe("quarantine");
  });
});

describe("planInboundMediaWrite (M1d / S2 / K9 parity)", () => {
  const sha = "a".repeat(64);
  const profileId = "tester-1";

  it("plans allow path for PNG with allowSystemOpen false", () => {
    const plan = planInboundMediaWrite({
      profileId,
      sha256: sha,
      mimeType: "image/png",
      fileName: "photo.png",
      byteLength: 128,
    });
    expect(plan.allowPreview).toBe(true);
    expect(plan.contentAvailabilityState).toBe("available");
    expect(plan.allowSystemOpen).toBe(false);
    expect(plan.quarantineRelativePath).toBe(
      buildProfileQuarantineRelativePath(profileId, sha),
    );
    expect(relativePathBelongsToProfileQuarantine(
      plan.quarantineRelativePath!,
      profileId,
    )).toBe(true);
  });

  it("quarantines denied exe and keeps allowSystemOpen false", () => {
    const plan = planInboundMediaWrite({
      profileId,
      sha256: sha,
      mimeType: "application/octet-stream",
      fileName: "evil.exe",
      byteLength: 64,
    });
    expect(plan.allowPreview).toBe(false);
    expect(plan.contentAvailabilityState).toBe("quarantined");
    expect(plan.allowSystemOpen).toBe(false);
    expect(plan.quarantineRelativePath).not.toBeNull();
  });

  it("rejects cross-profile path membership", () => {
    const path = buildProfileQuarantineRelativePath(profileId, sha)!;
    expect(relativePathBelongsToProfileQuarantine(path, "other-profile")).toBe(false);
  });
});
