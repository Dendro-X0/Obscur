import { describe, expect, it } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { createNativeOutboxDuePorts } from "./native-outbox-due-ports";

const createMemoryHost = (
  rows: ReadonlyArray<Record<string, unknown>>,
): HostEnginePort => {
  const calls: string[] = [];
  return {
    invoke: async (request: EngineInvokeRequest) => {
      calls.push(`${request.engine}.${request.method}`);
      if (request.engine === "dm" && request.method === "listOutboxDue") {
        return { ok: true, data: rows };
      }
      if (request.engine === "dm" && request.method === "bumpOutboxAttempt") {
        return { ok: true, data: { bumped: true } };
      }
      if (request.engine === "dm" && request.method === "removeOutbox") {
        return { ok: true, data: { removed: true } };
      }
      return { ok: false, errorMessage: `unexpected ${request.engine}.${request.method}` };
    },
    getSnapshot: async (engine, scope) => ({
      engine,
      scope,
      phase: "ready",
      revision: 1,
    }),
    subscribe: () => () => undefined,
    __calls: calls,
  } as HostEnginePort & { __calls: string[] };
};

describe("createNativeOutboxDuePorts (R28/R30)", () => {
  it("maps dm listOutboxDue rows", async () => {
    const ports = createNativeOutboxDuePorts({
      host: createMemoryHost([
        {
          message_event_id: "  m1  ",
          conversation_id: "dm:a:b",
          next_attempt_at: 10,
          attempt_count: 2,
          last_error: "timeout",
        },
        { message_event_id: "" },
      ]),
      profileId: "p1",
    });
    await expect(ports.listDue()).resolves.toEqual([
      {
        messageEventId: "m1",
        conversationId: "dm:a:b",
        nextAttemptAt: 10,
        attemptCount: 2,
        lastError: "timeout",
      },
    ]);
  });

  it("invokes bump and remove", async () => {
    const host = createMemoryHost([]) as HostEnginePort & { __calls: string[] };
    const ports = createNativeOutboxDuePorts({ host, profileId: "p1" });
    await ports.bumpRetry({
      messageEventId: "m1",
      nextAttemptAt: 99,
      lastError: "manual",
    });
    await ports.remove("m1");
    expect(host.__calls).toContain("dm.bumpOutboxAttempt");
    expect(host.__calls).toContain("dm.removeOutbox");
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
    const ports = createNativeOutboxDuePorts({ host, profileId: "p1" });
    await expect(ports.listDue()).rejects.toThrow(/invalid_scope/);
  });
});
