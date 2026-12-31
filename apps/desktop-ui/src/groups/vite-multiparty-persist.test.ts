/**
 * Hub CX — vite multiparty rooms residue L1 (reload-safe stranger CX).
 * ≠ multiparty sync Pass · ≠ live mesh.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";
import { createLinkedLabJoinedGroupsPair } from "./linked-lab-joined-groups";
import { createRemasterMultipartyWire } from "./remaster-multiparty-wire";
import {
  getViteMultipartyStorageKey,
  readViteMultipartyStore,
} from "./vite-multiparty-residue";

describe("vite multiparty persist (Hub CX)", () => {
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

  it("omits residue when profileId unset (wire soak memory)", async () => {
    const pair = createLinkedLabJoinedGroupsPair();
    await pair.alice.createJoined({ name: "ephemeral" });
    expect(window.localStorage.getItem(getViteMultipartyStorageKey("default"))).toBeNull();
  });

  it("persists room + message and hydrates on new remaster wire", async () => {
    const profileId = `mp-persist-${Date.now()}`;
    const first = createRemasterMultipartyWire({ profileId });
    const room = await first.remasterPorts.createJoined({ name: "persist-room" });
    await first.remasterPorts.sendMessage({
      groupId: room.id,
      plaintext: "hello after reload",
    });

    const residue = readViteMultipartyStore(profileId);
    expect(residue.rows.some((row) => row.id === room.id && row.name === "persist-room")).toBe(true);
    expect(residue.messagesByGroup.get(room.id)?.some((m) => m.plaintext.includes("reload"))).toBe(true);

    const second = createRemasterMultipartyWire({ profileId });
    const rooms = await second.remasterPorts.listJoined();
    expect(rooms.some((row) => row.id === room.id)).toBe(true);
    const messages = await second.remasterPorts.listMessages(room.id);
    expect(messages.some((m) => m.plaintext.includes("reload"))).toBe(true);
    expect(second.multipartySyncClaimable).toBe(false);
  });
});
