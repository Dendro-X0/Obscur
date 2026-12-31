import { describe, expect, it } from "vitest";
import { classifyMediaAccessError } from "./media-access";

describe("media-access (R3b)", () => {
  it("classifies getUserMedia errors", () => {
    expect(classifyMediaAccessError(Object.assign(new Error("x"), { name: "NotAllowedError" })))
      .toBe("permission_denied");
    expect(classifyMediaAccessError(Object.assign(new Error("x"), { name: "NotFoundError" })))
      .toBe("not_found");
    expect(classifyMediaAccessError(Object.assign(new Error("x"), { name: "NotReadableError" })))
      .toBe("unavailable");
    expect(classifyMediaAccessError(new Error("other"))).toBe("failed");
  });
});
