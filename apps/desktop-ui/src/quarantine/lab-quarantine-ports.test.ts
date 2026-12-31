import { describe, expect, it } from "vitest";
import { createLabQuarantinePorts } from "./lab-quarantine-ports";

describe("lab QuarantinePorts (M1d)", () => {
  it("attaches PNG as available and allows preview blob", async () => {
    const ports = createLabQuarantinePorts({ profileId: "alice" });
    const bytes = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
    const attached = await ports.attachBytes({
      fileName: "ok.png",
      mimeType: "image/png",
      bytes,
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }
    expect(attached.item.contentAvailabilityState).toBe("available");
    expect(attached.item.allowSystemOpen).toBe(false);
    const listed = await ports.listPending();
    expect(listed).toHaveLength(1);

    const preview = await ports.createPreviewObjectUrl(attached.item.id);
    expect(preview.ok).toBe(true);
    if (preview.ok) {
      ports.revokePreviewObjectUrl(preview.objectUrl);
    }
  });

  it("attaches exe as quarantined and denies preview", async () => {
    const ports = createLabQuarantinePorts({ profileId: "alice" });
    const attached = await ports.attachBytes({
      fileName: "payload.exe",
      mimeType: "application/octet-stream",
      bytes: new Uint8Array([1, 2, 3, 4]),
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }
    expect(attached.item.contentAvailabilityState).toBe("quarantined");
    expect(attached.item.allowPreview).toBe(false);

    const preview = await ports.createPreviewObjectUrl(attached.item.id);
    expect(preview).toEqual({ ok: false, reason: "preview_denied" });
  });

  it("hasItem + readBytesById round-trip for peer CAS offer", async () => {
    const ports = createLabQuarantinePorts({ profileId: "alice" });
    const bytes = new Uint8Array([137, 80, 78, 71, 1, 2, 3]);
    const attached = await ports.attachBytes({
      fileName: "cas.png",
      mimeType: "image/png",
      bytes,
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }
    expect(await ports.hasItem(attached.item.id)).toBe(true);
    expect(await ports.hasItem("deadbeef".repeat(8))).toBe(false);
    const read = await ports.readBytesById(attached.item.id);
    expect(read).not.toBeNull();
    expect(Array.from(read ?? [])).toEqual(Array.from(bytes));
  });

  it("discardItem removes pending entry so hasItem is false", async () => {
    const ports = createLabQuarantinePorts({ profileId: "alice" });
    const attached = await ports.attachBytes({
      fileName: "drop.png",
      mimeType: "image/png",
      bytes: new Uint8Array([137, 80, 78, 71, 9]),
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }
    const discarded = await ports.discardItem(attached.item.id);
    expect(discarded).toEqual({ ok: true });
    expect(await ports.hasItem(attached.item.id)).toBe(false);
    expect(await ports.listPending()).toHaveLength(0);
    expect(await ports.discardItem(attached.item.id)).toEqual({
      ok: false,
      reason: "not_found",
    });
  });

  it("requires export consent then save-as delivers bytes without system open", async () => {
    const saved: Array<{ fileName: string; byteLength: number }> = [];
    const ports = createLabQuarantinePorts({
      profileId: "alice",
      saveAs: ({ fileName, bytes }) => {
        saved.push({ fileName, byteLength: bytes.byteLength });
        return true;
      },
    });
    const attached = await ports.attachBytes({
      fileName: "payload.exe",
      mimeType: "application/octet-stream",
      bytes: new Uint8Array([9, 9, 9]),
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }
    expect(await ports.exportItem({
      itemId: attached.item.id,
      userConsentConfirmed: false,
    })).toEqual({ status: "consent_required" });

    expect(await ports.exportItem({
      itemId: attached.item.id,
      userConsentConfirmed: true,
    })).toEqual({ status: "saved" });
    expect(saved).toEqual([{ fileName: "payload.exe", byteLength: 3 }]);
  });
});
