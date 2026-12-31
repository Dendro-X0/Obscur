import { describe, expect, it } from "vitest";
import { resolveDesktopUiTorPorts } from "./resolve-tor-ports";

describe("resolve-tor-ports (R6d2)", () => {
  it("uses lab when forced", () => {
    const resolved = resolveDesktopUiTorPorts({
      profileId: "resolve-tor-lab",
      forceLabStubs: true,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports.getStatus().honesty.badge).toBe("off");
  });

  it("uses gateway probe ports by default", () => {
    const resolved = resolveDesktopUiTorPorts({
      profileId: "resolve-tor-gw",
      forceLabStubs: false,
    });
    expect(resolved.source).toBe("gateway");
  });
});
