/**
 * K54 — ports-only refresh when listUnreadConversationIds present.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  getConversationUnreadStorageKey,
  setConversationUnread,
} from "./conversation-unread";
import type { PrivateTrustHomePorts } from "./ports";
import { refreshUnreadIds } from "./refresh-unread-ids";

const PROFILE = "k54-profile";

describe("refreshUnreadIds (K54)", () => {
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
    window.localStorage.removeItem(getConversationUnreadStorageKey(PROFILE));
  });

  it("uses ports only when listUnreadConversationIds succeeds (no local merge)", async () => {
    setConversationUnread(PROFILE, "local-only", true);
    const ports = {
      listUnreadConversationIds: vi.fn(async () => ["kernel-a", "Kernel-B"]),
    } as unknown as PrivateTrustHomePorts;
    const setUnreadIds = vi.fn();
    await refreshUnreadIds(ports, PROFILE, setUnreadIds);
    expect(ports.listUnreadConversationIds).toHaveBeenCalledOnce();
    expect(setUnreadIds).toHaveBeenCalledWith(["kernel-a", "Kernel-B"]);
  });

  it("falls back to local residue when ports method missing", async () => {
    setConversationUnread(PROFILE, "local-a", true);
    const ports = {} as PrivateTrustHomePorts;
    const setUnreadIds = vi.fn();
    await refreshUnreadIds(ports, PROFILE, setUnreadIds);
    expect(setUnreadIds).toHaveBeenCalledWith(["local-a"]);
  });

  it("falls back to local residue when ports list throws", async () => {
    setConversationUnread(PROFILE, "local-b", true);
    const ports = {
      listUnreadConversationIds: vi.fn(async () => {
        throw new Error("kernel offline");
      }),
    } as unknown as PrivateTrustHomePorts;
    const setUnreadIds = vi.fn();
    await refreshUnreadIds(ports, PROFILE, setUnreadIds);
    expect(setUnreadIds).toHaveBeenCalledWith(["local-b"]);
  });
});
