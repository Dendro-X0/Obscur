import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_EMPTY_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_CONFIRM_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_PRODUCT,
  demoteCommunityInventLaundry,
} from "./stranger-first-impression-wave12-community";

describe("demoteCommunityInventLaundry (SFI12)", () => {
  it("keeps lab invent laundry when strangerFace is false", () => {
    const lab =
      "Left “Alpha” locally · multiparty leave Pass not claimed";
    expect(demoteCommunityInventLaundry(lab, false)).toBe(lab);
  });

  it("strips leave / push / Soft L3 invent laundry on stranger face", () => {
    expect(
      demoteCommunityInventLaundry(
        "Left “Alpha” locally · multiparty leave Pass not claimed",
        true,
      ),
    ).toBe("Left “Alpha” locally");
    expect(
      demoteCommunityInventLaundry(
        "Notifications on for “Alpha” · push delivery Pass not claimed · Soft L3 invent not claimed",
        true,
      ),
    ).toBe("Notifications on for “Alpha”");
  });

  it("product copy omits Pass invent", () => {
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_PRODUCT).not.toMatch(/Pass not claimed/i);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_CONFIRM_PRODUCT).not.toMatch(/Pass not claimed/i);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_EMPTY_PRODUCT).not.toMatch(/Soft L3/i);
  });
});
