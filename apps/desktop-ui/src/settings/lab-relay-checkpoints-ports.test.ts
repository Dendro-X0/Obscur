import { describe, expect, it } from "vitest";
import { createLabRelayCheckpointsPorts } from "./lab-relay-checkpoints-ports";

describe("createLabRelayCheckpointsPorts (R22)", () => {
  it("returns empty checkpoint list", async () => {
    const ports = createLabRelayCheckpointsPorts();
    await expect(ports.listCheckpoints()).resolves.toEqual([]);
  });
});
