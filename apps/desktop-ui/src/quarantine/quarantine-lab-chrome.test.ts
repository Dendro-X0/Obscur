import { describe, expect, it } from "vitest";
import { readQuarantineLabChromeEnabled } from "./quarantine-lab-chrome";

describe("readQuarantineLabChromeEnabled · A1 product face", () => {
  it("defaults off for stranger demoFace undefined/true", () => {
    expect(readQuarantineLabChromeEnabled({})).toBe(false);
    expect(readQuarantineLabChromeEnabled({ demoFace: true })).toBe(false);
  });

  it("on when demoFace === false", () => {
    expect(readQuarantineLabChromeEnabled({ demoFace: false })).toBe(true);
  });
});
