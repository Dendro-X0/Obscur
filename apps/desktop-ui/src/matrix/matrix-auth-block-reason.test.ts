import { describe, expect, it } from "vitest";
import {
  assessMatrixAccessTokenShape,
  classifyMatrixAuthBlockReason,
  formatMatrixLoginStatus,
} from "./matrix-auth-block-reason";

describe("matrix-auth-block-reason", () => {
  it("classifies unknown token as operator", () => {
    expect(
      classifyMatrixAuthBlockReason("Matrix M_UNKNOWN_TOKEN: Token is not active"),
    ).toBe("operator");
    expect(formatMatrixLoginStatus(new Error("Matrix M_UNKNOWN_TOKEN: Token is not active")))
      .toContain("credential residual only");
    expect(formatMatrixLoginStatus(new Error("Matrix M_UNKNOWN_TOKEN: Token is not active")))
      .toContain("cleartext feasibility retained (MP2 Pass)");
  });

  it("classifies generic fetch failures as network", () => {
    expect(classifyMatrixAuthBlockReason("Failed to fetch")).toBe("network");
    expect(formatMatrixLoginStatus(new Error("Failed to fetch")))
      .toContain("network/HS residual");
    expect(formatMatrixLoginStatus(new Error("Failed to fetch")))
      .toContain("cleartext feasibility retained (MP2 Pass)");
  });

  it("accepts short mat_ tokens that matrix.org whoami can accept", () => {
    const short = assessMatrixAccessTokenShape("mat_CD7RoqLEp582pG2eVwKyL91sJg9iRx_NxLjD2");
    expect(short.ok).toBe(true);
    expect(assessMatrixAccessTokenShape("").ok).toBe(false);
  });
});
