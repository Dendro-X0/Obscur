import { describe, expect, it } from "vitest";
import { pickFirstQueriedDevice, pickQueriedDevices } from "./matrix-keys-query";

const USER_B = "@bob:example.org";

describe("MP3i pickQueriedDevices", () => {
  it("extracts curve25519 devices for a user", () => {
    const deviceKeys = {
      [USER_B]: {
        DEVICEB: {
          user_id: USER_B,
          device_id: "DEVICEB",
          keys: {
            "curve25519:DEVICEB": "CURVE_B",
            "ed25519:DEVICEB": "ED_B",
          },
        },
        BAD: {
          keys: { "ed25519:BAD": "only-ed" },
        },
      },
    };
    const list = pickQueriedDevices(deviceKeys, USER_B);
    expect(list).toEqual([
      {
        userId: USER_B,
        deviceId: "DEVICEB",
        curve25519: "CURVE_B",
        ed25519: "ED_B",
      },
    ]);
    expect(pickFirstQueriedDevice(deviceKeys, USER_B)?.deviceId).toBe("DEVICEB");
    expect(pickFirstQueriedDevice(deviceKeys, "@missing:example.org")).toBeNull();
  });
});
