import { describe, expect, it } from "vitest";
import { demoteChatsInventLaundry } from "./stranger-first-impression-wave9-chats";

describe("demoteChatsInventLaundry (SFI9)", () => {
  it("keeps lab invent laundry when strangerFace is false", () => {
    const lab = "Pinned locally · Soft L3 invent not claimed · ≠ Continuity invent";
    expect(demoteChatsInventLaundry(lab, false)).toBe(lab);
  });

  it("strips Soft L3 / Continuity invent laundry on stranger face", () => {
    expect(
      demoteChatsInventLaundry(
        "Pinned locally · Soft L3 invent not claimed · ≠ Continuity invent",
        true,
      ),
    ).toBe("Pinned locally");
    expect(
      demoteChatsInventLaundry(
        "Already in thread · Soft L3 invent not claimed · messages never invent contacts",
        true,
      ),
    ).toBe("Already in thread · messages never invent contacts");
    expect(
      demoteChatsInventLaundry(
        "Accept owed · pending invite ≠ contact · Soft L3 invent not claimed",
        true,
      ),
    ).toBe("Accept owed · pending invite ≠ contact");
  });
});
