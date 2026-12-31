import { describe, expect, it } from "vitest";
import {
  armGatewayAwareAssistWatch,
  evaluateGatewayAwareAssist,
  markGatewayAwareAssistAdvanced,
} from "./tor-gateway-aware-assist";

const baseWatch = armGatewayAwareAssistWatch({
  applyId: "apply-1",
  armedAtMs: 1_000,
  assistStep: "obfs4",
});

describe("tor-gateway-aware-assist (R6e2)", () => {
  it("holds without watch · clears on preference off, automatic off, or ready", () => {
    expect(evaluateGatewayAwareAssist({
      preference: "on",
      phase: "error",
      watch: null,
      nowMs: 2_000,
    }).action).toBe("hold");

    expect(evaluateGatewayAwareAssist({
      preference: "on",
      phase: "error",
      watch: baseWatch,
      nowMs: 2_000,
      automaticBridgesEnabled: false,
      errorMs: 0,
    }).action).toBe("clear");

    expect(evaluateGatewayAwareAssist({
      preference: "off",
      phase: "error",
      watch: baseWatch,
      nowMs: 2_000,
    }).action).toBe("clear");

    const ready = evaluateGatewayAwareAssist({
      preference: "on",
      phase: "ready",
      watch: baseWatch,
      nowMs: 2_000,
    });
    expect(ready.action).toBe("clear");
    expect(ready.honesty).toContain("≠ Tor Verified");
    expect(ready.honesty).toContain("≠ Ready");
  });

  it("advances once on error after errorMs · then holds", () => {
    const advance = evaluateGatewayAwareAssist({
      preference: "on",
      phase: "error",
      watch: baseWatch,
      nowMs: 1_600,
      errorMs: 500,
    });
    expect(advance.action).toBe("advance");
    expect(advance.reason).toBe("phase_error");
    expect(advance.honesty).toContain("≠ Tor Verified");
    expect(advance.honesty).not.toMatch(/Verified\s*Pass/i);

    const marked = markGatewayAwareAssistAdvanced(baseWatch);
    expect(evaluateGatewayAwareAssist({
      preference: "on",
      phase: "error",
      watch: marked,
      nowMs: 9_000,
      errorMs: 500,
    }).action).toBe("hold");
  });

  it("waits then advances on prolonged starting/unavailable", () => {
    expect(evaluateGatewayAwareAssist({
      preference: "on",
      phase: "starting",
      watch: baseWatch,
      nowMs: 3_000,
      notReadyMs: 8_000,
    }).action).toBe("wait");

    const prolonged = evaluateGatewayAwareAssist({
      preference: "on",
      phase: "unavailable",
      watch: baseWatch,
      nowMs: 10_000,
      notReadyMs: 8_000,
    });
    expect(prolonged.action).toBe("advance");
    expect(prolonged.reason).toBe("phase_unavailable_prolonged");
    expect(prolonged.honesty).toContain("≠ Ready");
  });
});
