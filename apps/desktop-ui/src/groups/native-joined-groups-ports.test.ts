import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createMemoryAppDataFs } from "../quarantine/appdata-fs";
import { createNativeJoinedGroupsPorts } from "./native-joined-groups-ports";

const createMemoryHost = (): HostEnginePort => {
  const groups: Array<Record<string, unknown>> = [];
  const messages: Array<Record<string, unknown>> = [];
  const tombstones = new Set<string>();
  return {
    invoke: async (request: EngineInvokeRequest) => {
      if (request.engine !== "workspace") {
        return { ok: false, errorMessage: `unexpected ${request.engine}.${request.method}` };
      }
      if (request.method === "listGroups") {
        return { ok: true, data: groups };
      }
      if (request.method === "upsertGroup") {
        const payload = request.payload as Record<string, unknown> | undefined;
        if (!payload || typeof payload.id !== "string") {
          return { ok: false, errorMessage: "invalid upsert" };
        }
        const next = {
          id: payload.id,
          name: payload.name,
          kind: payload.kind,
          relay_url: payload.relay_url,
          joined_at: payload.joined_at,
        };
        const idx = groups.findIndex((row) => row.id === payload.id);
        if (idx >= 0) {
          groups[idx] = next;
        } else {
          groups.unshift(next);
        }
        return { ok: true, data: { upserted: true } };
      }
      if (request.method === "listGroupMessages") {
        const payload = request.payload as { groupId?: string } | undefined;
        const groupId = payload?.groupId ?? "";
        return {
          ok: true,
          data: messages.filter(
            (row) => row.group_id === groupId
              && typeof row.event_id === "string"
              && !tombstones.has(row.event_id),
          ),
        };
      }
      if (request.method === "insertGroupMessage") {
        const payload = request.payload as Record<string, unknown> | undefined;
        if (!payload || typeof payload.event_id !== "string") {
          return { ok: false, errorMessage: "invalid insert" };
        }
        messages.unshift({
          event_id: payload.event_id,
          group_id: payload.group_id,
          sender_pubkey: payload.sender_pubkey,
          plaintext: payload.plaintext,
          created_at: payload.created_at,
          received_at: payload.received_at,
        });
        return { ok: true, data: { inserted: true } };
      }
      if (request.method === "insertGroupTombstone") {
        const payload = request.payload as Record<string, unknown> | undefined;
        if (!payload || typeof payload.event_id !== "string") {
          return { ok: false, errorMessage: "invalid tombstone" };
        }
        tombstones.add(payload.event_id);
        return { ok: true, data: { inserted: true } };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    },
    getSnapshot: async (engine, scope) => ({
      engine,
      scope,
      phase: "ready",
      revision: 1,
    }),
    subscribe: () => () => undefined,
  };
};

describe("createNativeJoinedGroupsPorts (R13b / R45 / R46 / R48 / R51 / R52 / R54)", () => {
  it("maps workspace listGroups rows", async () => {
    const host = createMemoryHost();
    await host.invoke({
      engine: "workspace",
      method: "upsertGroup",
      scope: { profileId: "p1" },
      payload: {
        id: "room-1",
        profile_id: "p1",
        name: "Alpha",
        relay_url: "wss://relay.example",
        kind: "workspace",
        joined_at: 1_700_000_000_000,
      },
    });
    const ports = createNativeJoinedGroupsPorts({ host, profileId: "p1" });
    const list = await ports.listJoined();
    expect(list[0]).toMatchObject({
      id: "room-1",
      name: "Alpha",
      kind: "workspace",
      relayUrl: "wss://relay.example",
    });
  });

  it("createJoined + sendMessage round-trip", async () => {
    const ports = createNativeJoinedGroupsPorts({
      host: createMemoryHost(),
      profileId: "p1",
      fs: createMemoryAppDataFs(),
    });
    const created = await ports.createJoined({ name: "Team" });
    expect(created.kind).toBe("private_trust");
    const sent = await ports.sendMessage({ groupId: created.id, plaintext: "hi" });
    expect(sent.plaintext).toBe("hi");
    expect(sent.senderPubkey).toBe("p1");
    const thread = await ports.listMessages(created.id);
    expect(thread).toHaveLength(1);
    expect(thread[0]?.plaintext).toBe("hi");
  });

  it("inviteMember + removeMember persist in AppData roster", async () => {
    const fs = createMemoryAppDataFs();
    const ports = createNativeJoinedGroupsPorts({
      host: createMemoryHost(),
      profileId: "p1",
      fs,
    });
    const room = await ports.createJoined({ name: "Roster" });
    const seeded = await ports.listMembers(room.id);
    expect(seeded.some((row) => row.role === "self")).toBe(true);
    await ports.inviteMember({ groupId: room.id, memberPubkey: "PeerABC" });
    expect(await ports.listMembers(room.id)).toHaveLength(2);
    const reloaded = createNativeJoinedGroupsPorts({
      host: createMemoryHost(),
      profileId: "p1",
      fs,
    });
    expect(await reloaded.listMembers(room.id)).toHaveLength(2);
    await reloaded.removeMember({ groupId: room.id, memberPubkey: "peerabc" });
    expect(await reloaded.listMembers(room.id)).toHaveLength(1);
  });

  it("leaveJoined hides room from listJoined via AppData left-set", async () => {
    const fs = createMemoryAppDataFs();
    const host = createMemoryHost();
    const ports = createNativeJoinedGroupsPorts({
      host,
      profileId: "p1",
      fs,
    });
    const room = await ports.createJoined({ name: "Depart" });
    expect(await ports.listJoined()).toHaveLength(1);
    await ports.leaveJoined(room.id);
    expect(await ports.listJoined()).toHaveLength(0);
    const again = createNativeJoinedGroupsPorts({ host, profileId: "p1", fs });
    expect(await again.listJoined()).toHaveLength(0);
  });

  it("renameJoined upserts name via workspace.upsertGroup", async () => {
    const fs = createMemoryAppDataFs();
    const host = createMemoryHost();
    const ports = createNativeJoinedGroupsPorts({
      host,
      profileId: "p1",
      fs,
    });
    const room = await ports.createJoined({ name: "Before" });
    const renamed = await ports.renameJoined({ groupId: room.id, name: "After" });
    expect(renamed.name).toBe("After");
    expect(renamed.id).toBe(room.id);
    const list = await ports.listJoined();
    expect(list).toHaveLength(1);
    expect(list[0]?.name).toBe("After");
    await ports.leaveJoined(room.id);
    await expect(
      ports.renameJoined({ groupId: room.id, name: "Gone" }),
    ).rejects.toThrow(/Room not found/);
  });

  it("clearLocalThread tombstones messages so listMessages is empty", async () => {
    const ports = createNativeJoinedGroupsPorts({
      host: createMemoryHost(),
      profileId: "p1",
      fs: createMemoryAppDataFs(),
    });
    const room = await ports.createJoined({ name: "Wipe" });
    await ports.sendMessage({ groupId: room.id, plaintext: "one" });
    await ports.sendMessage({ groupId: room.id, plaintext: "two" });
    expect(await ports.listMessages(room.id)).toHaveLength(2);
    await ports.clearLocalThread(room.id);
    expect(await ports.listMessages(room.id)).toEqual([]);
  });

  it("deleteLocalMessage tombstones one row (R61)", async () => {
    const ports = createNativeJoinedGroupsPorts({
      host: createMemoryHost(),
      profileId: "p1",
      fs: createMemoryAppDataFs(),
    });
    const room = await ports.createJoined({ name: "Trim" });
    const keep = await ports.sendMessage({ groupId: room.id, plaintext: "keep" });
    const drop = await ports.sendMessage({ groupId: room.id, plaintext: "drop" });
    expect(await ports.listMessages(room.id)).toHaveLength(2);
    await ports.deleteLocalMessage({ groupId: room.id, eventId: drop.eventId });
    const remaining = await ports.listMessages(room.id);
    expect(remaining).toHaveLength(1);
    expect(remaining[0]?.eventId).toBe(keep.eventId);
    await expect(
      ports.deleteLocalMessage({ groupId: room.id, eventId: "missing" }),
    ).rejects.toThrow(/Message not found/);
  });

  it("throws on host error", async () => {
    const host: HostEnginePort = {
      invoke: async () => ({ ok: false, errorCode: "invalid_scope" }),
      getSnapshot: async (engine, scope) => ({
        engine,
        scope,
        phase: "ready",
        revision: 1,
      }),
      subscribe: () => () => undefined,
    };
    const ports = createNativeJoinedGroupsPorts({ host, profileId: "p1" });
    await expect(ports.listJoined()).rejects.toThrow(/invalid_scope/);
  });
});
