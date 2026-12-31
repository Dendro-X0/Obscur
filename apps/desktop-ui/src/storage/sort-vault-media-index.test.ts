import { describe, expect, it } from "vitest";
import type { VaultMediaIndexRow } from "./vault-media-index-ports";
import {
  nextVaultMediaIndexSort,
  sortVaultMediaIndexRows,
} from "./sort-vault-media-index";

const row = (
  partial: Partial<VaultMediaIndexRow> & Pick<VaultMediaIndexRow, "remoteUrl" | "fileName">,
): VaultMediaIndexRow => ({
  contentType: "",
  sizeBytes: 0,
  savedAtUnixMs: 0,
  ...partial,
});

describe("sort-vault-media-index (R94)", () => {
  const rows = [
    row({ remoteUrl: "cas:a", fileName: "zeta.png", savedAtUnixMs: 10 }),
    row({ remoteUrl: "cas:b", fileName: "alpha.png", savedAtUnixMs: 30 }),
    row({ remoteUrl: "cas:c", fileName: "mid.png", savedAtUnixMs: 20 }),
  ];

  it("sorts name-asc", () => {
    expect(sortVaultMediaIndexRows(rows, "name-asc").map((r) => r.fileName)).toEqual([
      "alpha.png",
      "mid.png",
      "zeta.png",
    ]);
  });

  it("sorts newest", () => {
    expect(sortVaultMediaIndexRows(rows, "newest").map((r) => r.savedAtUnixMs)).toEqual([
      30, 20, 10,
    ]);
  });

  it("cycles sort modes", () => {
    expect(nextVaultMediaIndexSort("name-asc")).toBe("name-desc");
    expect(nextVaultMediaIndexSort("oldest")).toBe("name-asc");
  });
});
