import { describe, expect, it } from "vitest";
import { demoteGroupsInventLaundry } from "./stranger-first-impression-wave11-groups";

describe("demoteGroupsInventLaundry (SFI11)", () => {
  it("keeps lab invent laundry when strangerFace is false", () => {
    const lab =
      "Created “Alpha” · local private-trust room · multiparty sync Pass not claimed · Soft L3 invent not claimed";
    expect(demoteGroupsInventLaundry(lab, false)).toBe(lab);
  });

  it("strips Soft L3 / multiparty / SFU invent laundry on stranger face", () => {
    expect(
      demoteGroupsInventLaundry(
        "Created “Alpha” · local private-trust room · multiparty sync Pass not claimed · Soft L3 invent not claimed",
        true,
      ),
    ).toBe("Created “Alpha” · local private-trust room");
    expect(
      demoteGroupsInventLaundry(
        "Message saved locally · multiparty sync Pass not claimed · ≠ delivered invent",
        true,
      ),
    ).toBe("Message saved locally");
    // Stranger send path (M5 claimable) — mutual fanout honesty · ≠ receipt / Soft L3 invent
    expect(
      "Saved · shared with mutual members when reachable · ≠ receipt invent",
    ).not.toMatch(/multiparty sync Pass|Soft L3|delivered invent/i);
    expect(
      demoteGroupsInventLaundry(
        "Select a room first · SFU video Pass not claimed",
        true,
      ),
    ).toBe("Select a room first");
    expect(
      demoteGroupsInventLaundry(
        "Pinned locally · Soft L3 invent not claimed · ≠ multiparty sync Pass",
        true,
      ),
    ).toBe("Pinned locally");
  });
});
