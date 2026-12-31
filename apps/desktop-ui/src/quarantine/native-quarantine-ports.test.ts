import { describe, expect, it } from "vitest";
import { createMemoryAppDataFs } from "./appdata-fs";
import { createNativeQuarantinePorts } from "./native-quarantine-ports";

describe("G4a native quarantine ports", () => {
  it("persists PNG under profile quarantine path and lists after reload", async () => {
    const fs = createMemoryAppDataFs();
    const ports = createNativeQuarantinePorts({ profileId: "alice", fs });
    const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
    const attached = await ports.attachBytes({
      fileName: "shot.png",
      mimeType: "image/png",
      bytes: png,
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }
    expect(attached.item.allowSystemOpen).toBe(false);
    expect(attached.item.quarantineRelativePath).toContain("profiles/alice/quarantine/");
    expect(fs.files.has(attached.item.quarantineRelativePath)).toBe(true);

    const reloaded = createNativeQuarantinePorts({ profileId: "alice", fs });
    const listed = await reloaded.listPending();
    expect(listed).toHaveLength(1);
    expect(listed[0]?.fileName).toBe("shot.png");

    const preview = await reloaded.createPreviewObjectUrl(attached.item.id);
    expect(preview.ok).toBe(true);
    if (preview.ok) {
      reloaded.revokePreviewObjectUrl(preview.objectUrl);
    }

    const exported = await reloaded.exportItem({
      itemId: attached.item.id,
      userConsentConfirmed: true,
    });
    expect(exported.status).toBe("saved");
    expect(fs.absoluteWrites.size).toBe(1);
  });

  it("denies cross-profile path membership on foreign index row", async () => {
    const fs = createMemoryAppDataFs();
    const alice = createNativeQuarantinePorts({ profileId: "alice", fs });
    const png = new Uint8Array([137, 80, 78, 71]);
    const attached = await alice.attachBytes({
      fileName: "a.png",
      mimeType: "image/png",
      bytes: png,
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }

    const bob = createNativeQuarantinePorts({ profileId: "bob", fs });
    const listed = await bob.listPending();
    expect(listed).toHaveLength(0);

    const preview = await bob.createPreviewObjectUrl(attached.item.id);
    expect(preview.ok).toBe(false);
    if (!preview.ok) {
      expect(preview.reason).toBe("not_found");
    }
  });

  it("discardItem removes AppData bytes and index row", async () => {
    const fs = createMemoryAppDataFs();
    const ports = createNativeQuarantinePorts({ profileId: "alice", fs });
    const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
    const attached = await ports.attachBytes({
      fileName: "drop.png",
      mimeType: "image/png",
      bytes: png,
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }
    const path = attached.item.quarantineRelativePath;
    expect(fs.files.has(path)).toBe(true);
    const discarded = await ports.discardItem(attached.item.id);
    expect(discarded).toEqual({ ok: true });
    expect(fs.files.has(path)).toBe(false);
    expect(await ports.listPending()).toHaveLength(0);
    expect(await ports.hasItem(attached.item.id)).toBe(false);
  });

  it("quarantines exe — preview denied · export needs consent", async () => {
    const fs = createMemoryAppDataFs();
    const ports = createNativeQuarantinePorts({ profileId: "alice", fs });
    const attached = await ports.attachBytes({
      fileName: "evil.exe",
      mimeType: "application/octet-stream",
      bytes: new Uint8Array([0x4d, 0x5a]),
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }
    expect(attached.item.contentAvailabilityState).toBe("quarantined");
    const preview = await ports.createPreviewObjectUrl(attached.item.id);
    expect(preview.ok).toBe(false);
    const noConsent = await ports.exportItem({
      itemId: attached.item.id,
      userConsentConfirmed: false,
    });
    expect(noConsent.status).toBe("consent_required");
  });
});
