import { describe, expect, it } from "vitest";
import {
  localAvatarErrorMessage,
  localAvatarSaveQuotaMessage,
  LOCAL_AVATAR_MAX_BYTES,
  LOCAL_AVATAR_MAX_EDGE_PX,
  LOCAL_AVATAR_STORE_MAX_CHARS,
} from "./local-avatar-file";

describe("local-avatar-file", () => {
  it("keeps a local-first size budget with compress-before-store", () => {
    expect(LOCAL_AVATAR_MAX_BYTES).toBe(5_000_000);
    expect(LOCAL_AVATAR_MAX_EDGE_PX).toBe(512);
    expect(LOCAL_AVATAR_STORE_MAX_CHARS).toBeLessThanOrEqual(400_000);
    expect(localAvatarErrorMessage("not_image")).toMatch(/image/i);
    expect(localAvatarErrorMessage("too_large")).toMatch(/5 MB/);
    expect(localAvatarSaveQuotaMessage()).toMatch(/local storage/i);
  });
});
