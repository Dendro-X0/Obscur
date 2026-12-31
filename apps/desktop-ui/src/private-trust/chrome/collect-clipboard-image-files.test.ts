/**
 * MB1 — clipboard image extract · ≠ media upload Pass.
 */
import { describe, expect, it } from "vitest";
import { collectClipboardImageFiles } from "./collect-clipboard-image-files";

function makeDataTransfer(opts: {
  items?: Array<{ kind: string; type: string; file: File | null }>;
  files?: File[];
}): DataTransfer {
  const itemsList = opts.items ?? [];
  const filesList = opts.files ?? [];
  const itemEntries = itemsList.map((row) => ({
    kind: row.kind,
    type: row.type,
    getAsFile: () => row.file,
  }));
  const items = Object.assign([...itemEntries], {
    length: itemEntries.length,
  }) as unknown as DataTransferItemList;
  const files = Object.assign([...filesList], {
    length: filesList.length,
    item: (index: number) => filesList[index] ?? null,
  }) as unknown as FileList;
  return { items, files } as DataTransfer;
}

describe("collectClipboardImageFiles", () => {
  it("returns empty for null / no images", () => {
    expect(collectClipboardImageFiles(null)).toEqual([]);
    expect(collectClipboardImageFiles(undefined)).toEqual([]);
    const textOnly = makeDataTransfer({
      items: [{ kind: "string", type: "text/plain", file: null }],
    });
    expect(collectClipboardImageFiles(textOnly)).toEqual([]);
  });

  it("extracts image/* items from clipboardData.items", () => {
    const png = new File([new Uint8Array([1, 2, 3])], "shot.png", {
      type: "image/png",
    });
    const dt = makeDataTransfer({
      items: [
        { kind: "string", type: "text/plain", file: null },
        { kind: "file", type: "image/png", file: png },
        { kind: "file", type: "application/pdf", file: new File([], "x.pdf", { type: "application/pdf" }) },
      ],
    });
    expect(collectClipboardImageFiles(dt)).toEqual([png]);
  });

  it("falls back to clipboardData.files when items yield none", () => {
    const jpeg = new File([new Uint8Array([9])], "clip.jpg", {
      type: "image/jpeg",
    });
    const dt = makeDataTransfer({
      items: [],
      files: [jpeg, new File([], "note.txt", { type: "text/plain" })],
    });
    expect(collectClipboardImageFiles(dt)).toEqual([jpeg]);
  });
});
