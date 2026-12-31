import { describe, expect, it, vi } from "vitest";
import type { QuarantinePorts } from "../quarantine/ports";
import { hydrateThreadAttachmentPreviews } from "./hydrate-thread-attachment-previews";

const ports = (overrides?: Partial<QuarantinePorts>): QuarantinePorts => ({
  profileId: "lab",
  listPending: async () => [],
  attachBytes: async () => ({ ok: false, reason: "unused" }),
  createPreviewObjectUrl: async () => ({ ok: false, reason: "preview_denied" }),
  revokePreviewObjectUrl: vi.fn(),
  exportItem: async () => ({ status: "cancelled" }),
  discardItem: async () => ({ ok: false, reason: "not_found" }),
  hasItem: async () => false,
  readBytesById: async () => null,
  ...overrides,
});

describe("hydrateThreadAttachmentPreviews", () => {
  it("maps successful previews and revokes them", async () => {
    const revoke = vi.fn();
    const create = vi.fn(async (itemId: string) => {
      if (itemId === "aaa") {
        return { ok: true as const, objectUrl: "blob:preview-a" };
      }
      return { ok: false as const, reason: "preview_denied" as const };
    });
    const result = await hydrateThreadAttachmentPreviews(
      ports({ createPreviewObjectUrl: create, revokePreviewObjectUrl: revoke }),
      ["AAA", "bbb", "aaa"],
    );
    expect(result.byItemId).toEqual({ aaa: "blob:preview-a" });
    expect(create).toHaveBeenCalledTimes(2);
    result.revokeAll();
    expect(revoke).toHaveBeenCalledWith("blob:preview-a");
  });
});
