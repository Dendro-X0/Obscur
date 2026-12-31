import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createNativeVaultMediaIndexPorts } from "./native-vault-media-index-ports";

const createMemoryHost = (): HostEnginePort & {
  rows: Array<Record<string, unknown>>;
} => {
  const rows: Array<Record<string, unknown>> = [];
  return {
    rows,
    invoke: async (request: EngineInvokeRequest) => {
      if (request.engine !== "persistence") {
        return { ok: false, errorMessage: `unexpected ${request.engine}.${request.method}` };
      }
      if (request.method === "listVaultMediaIndex") {
        return { ok: true, data: rows };
      }
      if (request.method === "upsertVaultMediaIndex") {
        const payload = request.payload as Record<string, unknown> | undefined;
        const remoteUrl = typeof payload?.remote_url === "string" ? payload.remote_url.trim() : "";
        if (!remoteUrl) {
          return { ok: false, errorMessage: "invalid upsert" };
        }
        const next = {
          remote_url: remoteUrl,
          file_name: payload?.file_name,
          content_type: payload?.content_type,
          size_bytes: payload?.size_bytes,
          saved_at_unix_ms: payload?.saved_at_unix_ms,
          relative_path: payload?.relative_path,
        };
        const idx = rows.findIndex((row) => row.remote_url === remoteUrl);
        if (idx >= 0) {
          rows[idx] = next;
        } else {
          rows.unshift(next);
        }
        return { ok: true, data: { upserted: true } };
      }
      if (request.method === "deleteVaultMediaIndex") {
        const payload = request.payload as { remote_url?: string } | undefined;
        const remoteUrl = payload?.remote_url?.trim() ?? "";
        const before = rows.length;
        for (let i = rows.length - 1; i >= 0; i -= 1) {
          if (rows[i]?.remote_url === remoteUrl) {
            rows.splice(i, 1);
          }
        }
        if (rows.length === before) {
          return { ok: false, errorMessage: "not found" };
        }
        return { ok: true, data: { deleted: true } };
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

describe("createNativeVaultMediaIndexPorts (R23 / R49)", () => {
  it("maps persistence listVaultMediaIndex rows", async () => {
    const host = createMemoryHost();
    host.rows.push(
      {
        remote_url: "  https://cdn.example/a  ",
        file_name: "a.bin",
        content_type: "application/octet-stream",
        size_bytes: 8,
        saved_at_unix_ms: 100,
      },
      { remote_url: "" },
      { remote_url: "https://cdn.example/b" },
    );
    const ports = createNativeVaultMediaIndexPorts({
      host,
      profileId: "p1",
    });
    await expect(ports.listIndex()).resolves.toEqual([
      {
        remoteUrl: "https://cdn.example/a",
        fileName: "a.bin",
        contentType: "application/octet-stream",
        sizeBytes: 8,
        savedAtUnixMs: 100,
        relativePath: "",
      },
      {
        remoteUrl: "https://cdn.example/b",
        fileName: "https://cdn.example/b",
        contentType: "",
        sizeBytes: 0,
        savedAtUnixMs: 0,
        relativePath: "",
      },
    ]);
  });

  it("upsertRef + deleteRef round-trip via persistence methods", async () => {
    const host = createMemoryHost();
    const ports = createNativeVaultMediaIndexPorts({ host, profileId: "p1" });
    const upserted = await ports.upsertRef({
      remoteUrl: "cas:deadbeef",
      fileName: "shot.png",
      contentType: "image/png",
      sizeBytes: 12,
      relativePath: "profiles/p1/quarantine/deadbeef.bin",
      explicitChatSave: true,
    });
    expect(upserted.remoteUrl).toBe("cas:deadbeef");
    expect(await ports.listIndex()).toHaveLength(1);
    await ports.deleteRef("cas:deadbeef");
    expect(await ports.listIndex()).toHaveLength(0);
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
    const ports = createNativeVaultMediaIndexPorts({ host, profileId: "p1" });
    await expect(ports.listIndex()).rejects.toThrow(/invalid_scope/);
  });
});
