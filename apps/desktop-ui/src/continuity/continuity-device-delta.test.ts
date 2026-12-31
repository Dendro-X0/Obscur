import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  acceptContinuityDeviceDeltaOffer,
  createContinuityDeviceDeltaOffer,
  getContinuityDeviceDeltasStorageKey,
  readContinuityDeviceDeltaRecords,
  recordOutgoingContinuityDeviceDelta,
  serializeContinuityDeviceDeltaOffer,
} from "./continuity-device-delta";
import { createLabContinuityPorts } from "./lab-continuity-ports";

describe("continuity-device-delta (F2a / Cut16)", () => {
  const profileId = "p-f2a";

  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });
    window.localStorage.removeItem(getContinuityDeviceDeltasStorageKey(profileId));
  });

  it("creates opaque offer with liveDeltaSyncClaimable false", () => {
    const offer = createContinuityDeviceDeltaOffer({
      targetDeviceId: "dev-a",
      inventoryHashes: ["tier:T0"],
    });
    expect(offer.liveDeltaSyncClaimable).toBe(false);
    expect(offer.honestyNote).toBe("opaque_device_delta");
    expect(offer.targetDeviceId).toBe("dev-a");
    expect(offer.transferCode).toMatch(/^\d{6}$/);
  });

  it("round-trips accept into local residue", () => {
    const offer = createContinuityDeviceDeltaOffer({ targetDeviceId: "dev-b" });
    recordOutgoingContinuityDeviceDelta({ profileId, offer });
    const accepted = acceptContinuityDeviceDeltaOffer({
      profileId,
      offerJson: serializeContinuityDeviceDeltaOffer(offer),
      transferCode: offer.transferCode,
    });
    expect(accepted.ok).toBe(true);
    expect(accepted.record?.status).toBe("accepted");
    expect(accepted.record?.liveDeltaSyncClaimable).toBe(false);
    expect(readContinuityDeviceDeltaRecords(profileId).some((row) => row.status === "accepted"))
      .toBe(true);
  });

  it("lab ports create/accept · claimable false", () => {
    const ports = createLabContinuityPorts();
    expect(ports.getLiveDeltaSyncClaimable?.()).toBe(false);
    const created = ports.createDeviceDeltaOffer!({ targetDeviceId: "lab-peer" });
    expect(created.ok).toBe(true);
    expect(created.liveDeltaSyncClaimable).toBe(false);
    const accepted = ports.acceptDeviceDeltaOffer!({
      offerJson: created.deltaOfferJson!,
      transferCode: created.transferCode!,
    });
    expect(accepted.ok).toBe(true);
    expect(ports.listDeviceDeltaRecords?.().length).toBeGreaterThanOrEqual(2);
  });
});
