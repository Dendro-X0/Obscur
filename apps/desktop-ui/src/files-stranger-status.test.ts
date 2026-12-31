import { describe, expect, it } from "vitest";
import { demoteFilesInventLaundry } from "./stranger-first-impression-wave14-product-i18n";

describe("demoteFilesInventLaundry (SFI14)", () => {
  it("keeps lab invent laundry when strangerFace is false", () => {
    const lab = "Quarantine list refreshed · ≠ AV invent · Soft L3 paused";
    expect(demoteFilesInventLaundry(lab, false)).toBe(lab);
  });

  it("strips Soft L3 / AV invent laundry on stranger face", () => {
    expect(
      demoteFilesInventLaundry(
        "Quarantine list refreshed · ≠ AV invent · Soft L3 paused",
        true,
      ),
    ).toBe("Quarantine list refreshed");
    expect(
      demoteFilesInventLaundry(
        "Opening vault preview · photo.jpg · AV Pass not claimed · Soft L3 invent not claimed",
        true,
      ),
    ).toBe("Opening vault preview · photo.jpg");
    expect(
      demoteFilesInventLaundry(
        "Sandboxed quarantine store · ≠ AV · Soft L3 paused · no system auto-open",
        true,
      ),
    ).toBe("Sandboxed quarantine store");
  });
});
