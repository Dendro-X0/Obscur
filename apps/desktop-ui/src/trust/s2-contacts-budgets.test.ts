import { describe, expect, it } from "vitest";
import {
  S2_PEER_DEMOTE_SOAK_PATH,
  S2_STICKY_SOAK_PATH,
  S2_VISUAL_STAMP,
} from "./s2-contacts-budgets";

describe("S2 contacts budgets", () => {
  it("stamp + soak paths are fixed strings", () => {
    expect(S2_VISUAL_STAMP).toBe("s2");
    expect(S2_STICKY_SOAK_PATH).toContain("r4-soft-l3-crm-sticky");
    expect(S2_PEER_DEMOTE_SOAK_PATH).toContain("r9a-soft-l3-peer-demote");
  });
});
