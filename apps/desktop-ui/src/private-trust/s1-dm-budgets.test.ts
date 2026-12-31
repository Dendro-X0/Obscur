import { describe, expect, it } from "vitest";
import {
  S1_DUAL_PROFILE_SOAK_PATH,
  S1_THREAD_PAGE_LIMIT,
  S1_VISUAL_STAMP,
} from "./s1-dm-budgets";

describe("S1 DM budgets", () => {
  it("bounds thread page to ≤200", () => {
    expect(S1_THREAD_PAGE_LIMIT).toBe(200);
    expect(S1_THREAD_PAGE_LIMIT).toBeLessThanOrEqual(200);
  });

  it("stamps s1 and points dual-profile soak at B3 artifact", () => {
    expect(S1_VISUAL_STAMP).toBe("s1");
    expect(S1_DUAL_PROFILE_SOAK_PATH).toContain("b3-l3-native-pass");
  });
});
