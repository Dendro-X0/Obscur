import { describe, expect, it } from "vitest";
import {
  S4_EXPORT_CONSENT_SOAK_PATH,
  S4_GROUPS_ACL_SOAK_PATH,
  S4_PROFILES_SOAK_PATH,
  S4_VISUAL_STAMP,
} from "./s4-permissions-budgets";

describe("S4 permissions budgets", () => {
  it("stamp + soak paths are fixed strings", () => {
    expect(S4_VISUAL_STAMP).toBe("s4");
    expect(S4_PROFILES_SOAK_PATH).toContain("pd1-remaster-hard-profiles");
    expect(S4_EXPORT_CONSENT_SOAK_PATH).toContain("quarantine-export-consent");
    expect(S4_GROUPS_ACL_SOAK_PATH).toContain("native-joined-groups-ports");
  });
});
