import { describe, expect, it } from "vitest";
import { createLabAccountSpineSyncPorts } from "./lab-account-spine-sync-ports";

describe("AS4b lab account-state sync ports", () => {
  it("round-trips publish → restore · claimable false", async () => {
    const ports = createLabAccountSpineSyncPorts();
    const published = await ports.publishAccountState({
      continuityPassphrase: "lab-pass",
    });
    expect(published.ok).toBe(true);
    expect(published.claimable).toBe(false);
    expect(published.carrier).toBe("lab_memory");

    const restored = await ports.restoreAccountState({
      continuityPassphrase: "lab-pass",
    });
    expect(restored.ok).toBe(true);
    expect(restored.claimable).toBe(false);
  });

  it("refuses restore without publish", async () => {
    const ports = createLabAccountSpineSyncPorts();
    const restored = await ports.restoreAccountState({
      continuityPassphrase: "lab-pass",
    });
    expect(restored.ok).toBe(false);
    expect(restored.reasonCode).toBe("no_backup");
  });
});
