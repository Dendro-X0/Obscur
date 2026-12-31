import { describe, expect, it } from "vitest";
import { resolveConnectionProfileFace } from "./connection-profile-resolved-face";

describe("resolveConnectionProfileFace", () => {
  it("prefers CRM edge over Discovery resolve hints", () => {
    const face = resolveConnectionProfileFace({
      edgeDisplayLabel: "CRM Name",
      edgeAvatarUrl: "crm-avatar",
      resolvedDisplayLabel: "Tester 2",
      resolvedAvatarUrl: "resolve-avatar",
    });
    expect(face.displayLabel).toBe("CRM Name");
    expect(face.avatarUrl).toBe("crm-avatar");
  });

  it("uses Discovery resolve when stranger has no CRM edge", () => {
    const face = resolveConnectionProfileFace({
      edgeDisplayLabel: null,
      edgeAvatarUrl: null,
      resolvedDisplayLabel: "Tester 2",
      resolvedAvatarUrl: "data:image/png;base64,abc",
    });
    expect(face.displayLabel).toBe("Tester 2");
    expect(face.avatarUrl).toBe("data:image/png;base64,abc");
  });

  it("returns nulls when nothing resolved · ≠ invent face", () => {
    const face = resolveConnectionProfileFace({});
    expect(face.displayLabel).toBeNull();
    expect(face.avatarUrl).toBeNull();
  });
});
