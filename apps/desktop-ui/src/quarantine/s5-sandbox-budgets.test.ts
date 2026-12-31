import { describe, expect, it } from "vitest";
import {
  S5_EXPORT_CONSENT_SOAK_PATH,
  S5_INBOUND_POLICY_SOAK_PATH,
  S5_QUARANTINE_PATH_SOAK_PATH,
  S5_VISUAL_STAMP,
} from "./s5-sandbox-budgets";

describe("S5 sandbox budgets", () => {
  it("stamp + soak paths are fixed strings", () => {
    expect(S5_VISUAL_STAMP).toBe("s5");
    expect(S5_EXPORT_CONSENT_SOAK_PATH).toContain("quarantine-export-consent");
    expect(S5_INBOUND_POLICY_SOAK_PATH).toContain("inbound-media-policy");
    expect(S5_QUARANTINE_PATH_SOAK_PATH).toContain("inbound-media-quarantine");
  });
});
