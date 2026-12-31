import { describe, expect, it } from "vitest";
import {
  SL3F_B4_SCHEDULE_SOAK_PATH,
  SL3F_LOCAL_L2_SOAK_PATH,
  SL3F_MESH_GATES_SOAK_PATH,
  SL3F_PEER_DEMOTE_SOAK_PATH,
  SL3F_STICKY_SOAK_PATH,
  SL3F_VISUAL_STAMP,
} from "./soft-l3-fixed-budgets";

describe("Soft L3 Fixed budgets", () => {
  it("stamp + soak paths are fixed strings", () => {
    expect(SL3F_VISUAL_STAMP).toBe("sl3f");
    expect(SL3F_STICKY_SOAK_PATH).toContain("r4-soft-l3-crm-sticky");
    expect(SL3F_PEER_DEMOTE_SOAK_PATH).toContain("r9a-soft-l3-peer-demote");
    expect(SL3F_LOCAL_L2_SOAK_PATH).toContain("soft-l3-dual-device-l2-local");
    expect(SL3F_MESH_GATES_SOAK_PATH).toContain("soft-l3-dual-device-l2.test");
    expect(SL3F_B4_SCHEDULE_SOAK_PATH).toContain("b4-mesh-soft-l3-schedule-l2-soak");
  });
});
