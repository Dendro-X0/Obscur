import { describe, expect, it } from "vitest";
import { createLabVaultMediaIndexPorts } from "./lab-vault-media-index-ports";
import { resolveDesktopUiVaultMediaIndexPorts } from "./resolve-vault-media-index-ports";
import type { VaultMediaIndexPorts } from "./vault-media-index-ports";

const createStubNative = (): VaultMediaIndexPorts => ({
  listIndex: async () => [
    {
      remoteUrl: "https://cdn.example/a",
      fileName: "a.bin",
      contentType: "application/octet-stream",
      sizeBytes: 8,
      savedAtUnixMs: 1,
    },
  ],
  upsertRef: async (params) => ({
    remoteUrl: params.remoteUrl,
    fileName: params.fileName,
    contentType: params.contentType,
    sizeBytes: params.sizeBytes,
    savedAtUnixMs: 1,
    relativePath: params.relativePath,
  }),
  deleteRef: async () => undefined,
});

describe("resolveDesktopUiVaultMediaIndexPorts (R23)", () => {
  const lab = createLabVaultMediaIndexPorts();
  const native = createStubNative();

  it("uses lab when forceLabStubs", () => {
    const resolved = resolveDesktopUiVaultMediaIndexPorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("uses native when host present and stubs off", () => {
    const resolved = resolveDesktopUiVaultMediaIndexPorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent", () => {
    const resolved = resolveDesktopUiVaultMediaIndexPorts({
      isNativeRuntime: false,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
