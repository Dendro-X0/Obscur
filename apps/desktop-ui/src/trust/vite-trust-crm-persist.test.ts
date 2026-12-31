/**
 * Hub CX — vite Trust CRM residue L1 (reload-safe stranger CX).
 * ≠ Soft L3 invent · ≠ Continuity invent.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";
import { createLabTrustPorts } from "./lab-trust-ports";
import {
  getViteTrustCrmStorageKey,
  readViteTrustCrmResidue,
} from "./vite-trust-residue";

const PEER = `aa${"1".repeat(62)}`;

describe("vite Trust CRM persist (Hub CX)", () => {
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
  });

  it("omits residue when profileId unset (Soft L3 soak memory)", async () => {
    const ports = createLabTrustPorts();
    await ports.upsertPeer({ peerPubkey: PEER, state: "trusted" });
    expect(window.localStorage.getItem(getViteTrustCrmStorageKey("default"))).toBeNull();
  });

  it("persists edge + label and hydrates on new ports construct", async () => {
    const profileId = `crm-persist-${Date.now()}`;
    const first = createLabTrustPorts({ profileId, selfPubkey: "11".repeat(32) });
    await first.upsertPeer({ peerPubkey: PEER, state: "trusted" });
    await first.setPeerLabel({ peerPubkey: PEER, label: "Ada" });

    const residue = readViteTrustCrmResidue(profileId);
    expect(residue.edges.some((row) => row.peerPubkey === PEER && row.state === "trusted")).toBe(true);
    expect(residue.labels[PEER]).toBe("Ada");

    const second = createLabTrustPorts({ profileId, selfPubkey: "11".repeat(32) });
    const edges = await second.listEdges();
    const row = edges.find((edge) => edge.peerPubkey === PEER);
    expect(row?.state).toBe("trusted");
    expect(row?.displayLabel).toBe("Ada");
  });

  it("persists Share Me label stash before edge exists", async () => {
    const profileId = `crm-stash-${Date.now()}`;
    const first = createLabTrustPorts({ profileId, selfPubkey: "11".repeat(32) });
    await first.setPeerLabel({
      peerPubkey: PEER,
      label: "Tester2",
      avatarUrl: "data:image/png;base64,aaa",
    });
    expect(readViteTrustCrmResidue(profileId).labels[PEER]).toBe("Tester2");
    expect(readViteTrustCrmResidue(profileId).avatars[PEER]).toBe("data:image/png;base64,aaa");
    expect(readViteTrustCrmResidue(profileId).edges).toHaveLength(0);

    const second = createLabTrustPorts({ profileId, selfPubkey: "11".repeat(32) });
    await second.upsertPeer({ peerPubkey: PEER, state: "trusted" });
    const row = (await second.listEdges()).find((edge) => edge.peerPubkey === PEER);
    expect(row?.displayLabel).toBe("Tester2");
    expect(row?.avatarUrl).toBe("data:image/png;base64,aaa");
  });
});
