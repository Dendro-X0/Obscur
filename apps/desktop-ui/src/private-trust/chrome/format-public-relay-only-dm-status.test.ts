import { describe, expect, it } from "vitest";
import { formatPublicRelayOnlyDmSendStatus } from "./format-public-relay-only-dm-status";

describe("formatPublicRelayOnlyDmSendStatus · P1.4", () => {
  it("dial unpaid · nostr publish fail · ≠ delivered", () => {
    expect(formatPublicRelayOnlyDmSendStatus({
      ok: false,
      protocolId: "nostr",
      hasDmCarrier: false,
      error: "nostr_publish_failed",
    })).toBe("nostr_publish_failed · dial unpaid · ≠ delivered");

    expect(formatPublicRelayOnlyDmSendStatus({
      ok: false,
      protocolId: "nostr",
      hasDmCarrier: false,
      error: "No relays configured · Settings → Obscur-Nostr",
    })).toMatch(/dial unpaid · ≠ delivered/);

    expect(formatPublicRelayOnlyDmSendStatus({
      ok: false,
      protocolId: "nostr",
      hasDmCarrier: false,
    })).toBe("Public relay dial unpaid · not sent · ≠ delivered");
  });

  it("accepted on public relay · sole path · peer relay sync unpaid", () => {
    expect(formatPublicRelayOnlyDmSendStatus({
      ok: true,
      deliveryStatus: "accepted",
      protocolId: "nostr",
      hasDmCarrier: false,
    })).toBe(
      "Accepted on public relay (≠ delivered) · peer relay sync unpaid until they catch up",
    );
  });

  it("accepted on public relay · carrier fanout present · peer sync when online", () => {
    expect(formatPublicRelayOnlyDmSendStatus({
      ok: true,
      deliveryStatus: "accepted",
      protocolId: "nostr",
      hasDmCarrier: true,
    })).toBe("Accepted on public relay (≠ delivered) · peer sync when online");
  });

  it("pending · device-local only", () => {
    expect(formatPublicRelayOnlyDmSendStatus({
      ok: true,
      deliveryStatus: "pending",
      protocolId: "private_dc",
      hasDmCarrier: true,
    })).toMatch(/Saved on this device only/);
  });

  it("never invents delivered without ≠", () => {
    const lines = [
      formatPublicRelayOnlyDmSendStatus({
        ok: true,
        deliveryStatus: "accepted",
        protocolId: "nostr",
        hasDmCarrier: false,
      }),
      formatPublicRelayOnlyDmSendStatus({
        ok: false,
        protocolId: "nostr",
        hasDmCarrier: false,
        error: "nostr_publish_failed",
      }),
    ];
    for (const line of lines) {
      expect(line).toMatch(/≠ delivered/);
      expect(line.toLowerCase().includes("delivered") && !line.includes("≠ delivered")).toBe(false);
    }
  });
});

