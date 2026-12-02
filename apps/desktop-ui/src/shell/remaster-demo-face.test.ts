import { describe, expect, it } from "vitest";
import { evaluateRemasterDemoFace, isRemasterDemoFace } from "./remaster-demo-face";

describe("U-demo remaster demo face", () => {
  it("defaults demo face on · copy chrome hidden", () => {
    expect(isRemasterDemoFace()).toBe(true);
    const state = evaluateRemasterDemoFace();
    expect(state.demoFace).toBe(true);
    expect(state.copyChromeVisible).toBe(false);
    expect(state.honesty).toContain("Demo face on");
    expect(state.honesty).toContain("everyday product face");
    expect(state.honesty).toContain("Tor/DHT unsupported");
  });

  it("override can force demo face off", () => {
    const state = evaluateRemasterDemoFace({ demoFace: false });
    expect(state.demoFace).toBe(false);
    expect(state.copyChromeVisible).toBe(true);
    expect(state.honesty).toContain("Demo face off");
    expect(state.honesty).toContain("lab copy chrome visible");
  });
});
