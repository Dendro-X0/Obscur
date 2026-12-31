import { describe, expect, it } from "vitest";
import {
  buildLocalProfileFaceBundle,
  localProfileFaceFieldsFromBundle,
  parseLocalProfileFaceBundleJson,
  serializeLocalProfileFaceBundle,
} from "./local-profile-face-bundle";

describe("local-profile-face-bundle", () => {
  it("round-trips face fields without inventing keys", () => {
    const bundle = buildLocalProfileFaceBundle({
      profileId: "default",
      displayName: "Ada",
      username: "ada",
      avatarUrl: "https://example.com/ada.png",
      description: "Local bio for Discovery face",
      friendCode: "obscur-pl5tkj",
      nowUnixMs: 1_700_000_000_000,
    });
    const raw = serializeLocalProfileFaceBundle(bundle);
    expect(raw).toContain("obscur.local-profile-face.v1");
    expect(raw).toContain("OBSCUR-PL5TKJ");
    expect(raw).toContain("Local bio for Discovery face");
    expect(raw).not.toMatch(/encryptedPrivateKey|nsec|privateKey|OB2-/i);
    const parsed = parseLocalProfileFaceBundleJson(raw);
    expect(parsed).toEqual({
      ...bundle,
      friendCode: "OBSCUR-PL5TKJ",
    });
    expect(localProfileFaceFieldsFromBundle(parsed!)).toEqual({
      displayName: "Ada",
      username: "ada",
      avatarUrl: "https://example.com/ada.png",
      description: "Local bio for Discovery face",
      friendCode: "OBSCUR-PL5TKJ",
    });
  });

  it("rejects foreign or malformed payloads", () => {
    expect(parseLocalProfileFaceBundleJson("{}")).toBeNull();
    expect(parseLocalProfileFaceBundleJson('{"kind":"other"}')).toBeNull();
    expect(parseLocalProfileFaceBundleJson("not-json")).toBeNull();
  });
});
