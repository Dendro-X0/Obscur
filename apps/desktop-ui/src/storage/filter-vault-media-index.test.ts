import { describe, expect, it } from "vitest";
import { filterVaultMediaIndexRows } from "./filter-vault-media-index";
import type { VaultMediaIndexRow } from "./vault-media-index-ports";

const row = (
  partial: Partial<VaultMediaIndexRow> & Pick<VaultMediaIndexRow, "remoteUrl" | "fileName">,
): VaultMediaIndexRow => ({
  contentType: "",
  sizeBytes: 0,
  savedAtUnixMs: 0,
  ...partial,
});

describe("filter-vault-media-index (R72)", () => {
  const rows = [
    row({ remoteUrl: "cas:aaa", fileName: "photo.png", contentType: "image/png" }),
    row({ remoteUrl: "cas:bbb", fileName: "notes.txt", contentType: "text/plain" }),
  ];

  it("returns all when query empty", () => {
    expect(filterVaultMediaIndexRows(rows, "  ")).toEqual(rows);
  });

  it("filters by fileName case-insensitively", () => {
    expect(filterVaultMediaIndexRows(rows, "PHOTO")).toEqual([rows[0]]);
  });

  it("filters by contentType", () => {
    expect(filterVaultMediaIndexRows(rows, "text/plain")).toEqual([rows[1]]);
  });
});
