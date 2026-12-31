import { describe, expect, it } from "vitest";
import { createLabConfiguredRelayUrlsPorts } from "./lab-configured-relay-urls-ports";

describe("createLabConfiguredRelayUrlsPorts (R21)", () => {
  it("returns empty configured list", async () => {
    const ports = createLabConfiguredRelayUrlsPorts();
    await expect(ports.listConfigured()).resolves.toEqual([]);
  });
});
