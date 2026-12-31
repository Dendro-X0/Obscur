import { describe, expect, it } from "vitest";
import {
  createRemasterMultipartyWire,
  runRemasterMultipartyWireSoak,
} from "./remaster-multiparty-wire";

describe("R5m remaster multiparty wire", () => {
  it("binds remaster + peer to shared store · claimable false", () => {
    const wire = createRemasterMultipartyWire();
    expect(wire.remasterPorts).toBe(wire.pair.alice);
    expect(wire.peerPorts).toBe(wire.pair.bob);
    expect(wire.multipartySyncClaimable).toBe(false);
  });

  it("remaster↔peer visibility soak · Pass not claimed", async () => {
    const result = await runRemasterMultipartyWireSoak();
    expect(result.ok).toBe(true);
    expect(result.surface).toBe("remaster_wire");
    expect(result.multipartySyncClaimable).toBe(false);
    expect(result.aliceSawBob).toBe(true);
    expect(result.bobSawAlice).toBe(true);
    expect(result.detail).toContain("Pass not claimed");
  });
});
