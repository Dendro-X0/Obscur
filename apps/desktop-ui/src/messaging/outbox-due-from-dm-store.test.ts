/**
 * K59 — OutboxDue adapter over DmStore.
 */
import { describe, expect, it, vi } from "vitest";
import { createOutboxDuePortsFromDmStore } from "./outbox-due-from-dm-store";

describe("createOutboxDuePortsFromDmStore (K59)", () => {
  it("maps listDue / bumpRetry / remove onto DmStore methods", async () => {
    const listOutboxDue = vi.fn(async () => [{
      messageEventId: "m1",
      profileId: "p1",
      conversationId: "c1",
      nextAttemptAt: 10,
      attemptCount: 2,
      lastError: "x",
    }]);
    const bumpOutboxAttempt = vi.fn(async () => undefined);
    const removeOutbox = vi.fn(async () => undefined);
    const ports = createOutboxDuePortsFromDmStore({
      listOutboxDue,
      bumpOutboxAttempt,
      removeOutbox,
    });
    await expect(ports.listDue()).resolves.toEqual([{
      messageEventId: "m1",
      conversationId: "c1",
      nextAttemptAt: 10,
      attemptCount: 2,
      lastError: "x",
    }]);
    await ports.bumpRetry({ messageEventId: "m1", nextAttemptAt: 20, lastError: "y" });
    await ports.remove("m1");
    expect(bumpOutboxAttempt).toHaveBeenCalledWith({
      messageEventId: "m1",
      nextAttemptAt: 20,
      lastError: "y",
    });
    expect(removeOutbox).toHaveBeenCalledWith("m1");
  });
});
