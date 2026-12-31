import { describe, expect, it } from "vitest";
import {
  S3_DUAL_PEER_SOAK_PATH,
  S3_NATIVE_ROSTER_SOAK_PATH,
  S3_VISUAL_STAMP,
} from "./s3-groups-budgets";

describe("S3 groups budgets", () => {
  it("stamp + soak paths are fixed strings", () => {
    expect(S3_VISUAL_STAMP).toBe("s3");
    expect(S3_DUAL_PEER_SOAK_PATH).toContain("linked-lab-joined-groups");
    expect(S3_NATIVE_ROSTER_SOAK_PATH).toContain("native-joined-groups-ports");
  });
});
