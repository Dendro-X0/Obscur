import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createNativeProfileWipePorts } from "./native-profile-wipe-ports";

const createMemoryHost = (report: Record<string, unknown>): HostEnginePort => ({
  invoke: async (request: EngineInvokeRequest) => {
    if (request.engine !== "persistence" || request.method !== "wipeProfileLocalData") {
      return { ok: false, errorMessage: `unexpected ${request.engine}.${request.method}` };
    }
    return { ok: true, data: report };
  },
  getSnapshot: async (engine, scope) => ({
    engine,
    scope,
    phase: "ready",
    revision: 1,
  }),
  subscribe: () => () => undefined,
});

describe("createNativeProfileWipePorts (R26)", () => {
  it("maps persistence wipeProfileLocalData report", async () => {
    const ports = createNativeProfileWipePorts({
      host: createMemoryHost({
        profile_id: "p1",
        rows_deleted: 7,
        profile_row_deleted: false,
      }),
      profileId: "p1",
    });
    await expect(ports.wipeLocalData()).resolves.toEqual({
      profileId: "p1",
      rowsDeleted: 7,
      profileRowDeleted: false,
    });
  });

  it("throws on host error", async () => {
    const host: HostEnginePort = {
      invoke: async () => ({ ok: false, errorCode: "db_error" }),
      getSnapshot: async (engine, scope) => ({
        engine,
        scope,
        phase: "ready",
        revision: 1,
      }),
      subscribe: () => () => undefined,
    };
    const ports = createNativeProfileWipePorts({ host, profileId: "p1" });
    await expect(ports.wipeLocalData()).rejects.toThrow(/db_error/);
  });
});
