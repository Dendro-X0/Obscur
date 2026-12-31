import { describe, expect, it } from "vitest";
import { demoteMatrixInventLaundry } from "./stranger-first-impression-wave15-matrix";

describe("demoteMatrixInventLaundry (SFI15)", () => {
  it("keeps lab invent laundry when strangerFace is false", () => {
    const lab = "Synced 3 room(s) · Matrix promote cleartext Pass · ≠ Olm Pass";
    expect(demoteMatrixInventLaundry(lab, false)).toBe(lab);
  });

  it("strips Olm / Pass invent laundry on stranger face", () => {
    expect(
      demoteMatrixInventLaundry(
        "Synced 3 room(s) · Matrix promote cleartext Pass · ≠ Olm Pass",
        true,
      ),
    ).toBe("Synced 3 room(s)");
    expect(
      demoteMatrixInventLaundry(
        "Sent probe $abc · Matrix promote cleartext Pass · ≠ Olm Pass",
        true,
      ),
    ).toBe("Sent probe $abc");
    expect(
      demoteMatrixInventLaundry(
        "Room id required for Pass bar send probe · ≠ Olm Pass",
        true,
      ),
    ).toBe("Room id required");
    expect(
      demoteMatrixInventLaundry("Olm product path not wired · ≠ Olm Pass", true),
    ).toBe("Olm product path not available");
  });
});
