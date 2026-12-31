import { describe, expect, it } from "vitest";
import { createLabVaultMediaIndexPorts } from "./lab-vault-media-index-ports";

describe("createLabVaultMediaIndexPorts (R23 / R49)", () => {
  it("starts empty then upsertRef / deleteRef round-trip", async () => {
    const ports = createLabVaultMediaIndexPorts();
    await expect(ports.listIndex()).resolves.toEqual([]);
    const row = await ports.upsertRef({
      remoteUrl: "cas:abc",
      fileName: "a.png",
      contentType: "image/png",
      sizeBytes: 4,
      relativePath: "profiles/p/quarantine/abc.bin",
      explicitChatSave: true,
    });
    expect(row.remoteUrl).toBe("cas:abc");
    expect(await ports.listIndex()).toHaveLength(1);
    await ports.deleteRef("cas:abc");
    await expect(ports.listIndex()).resolves.toEqual([]);
  });

  it("refuses data: and blob: remote urls", async () => {
    const ports = createLabVaultMediaIndexPorts();
    await expect(
      ports.upsertRef({
        remoteUrl: "data:text/plain,hi",
        fileName: "x",
        contentType: "text/plain",
        sizeBytes: 2,
        relativePath: "x",
      }),
    ).rejects.toThrow(/data:\/blob:/);
  });
});
