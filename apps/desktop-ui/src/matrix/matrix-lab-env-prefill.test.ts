import { describe, expect, it } from "vitest";
import { readMatrixLabEnvPrefill } from "./matrix-lab-env-prefill";

describe("matrix-lab-env-prefill", () => {
  it("marks present when HS + token provided via reader", () => {
    const table: Record<string, string> = {
      OBSCUR_MATRIX_HS_URL: "https://matrix.example",
      OBSCUR_MATRIX_USER: "@lab:matrix.example",
      OBSCUR_MATRIX_ACCESS_TOKEN: `syt_${"x".repeat(80)}`,
      OBSCUR_MATRIX_ROOM_ID: "!room:matrix.example",
    };
    const prefill = readMatrixLabEnvPrefill((key) => table[key] ?? "");
    expect(prefill.present).toBe(true);
    expect(prefill.homeserverUrl).toBe("https://matrix.example");
    expect(prefill.userId).toBe("@lab:matrix.example");
    expect(prefill.roomId).toBe("!room:matrix.example");
    expect(prefill.accessToken.length).toBeGreaterThan(60);
  });

  it("marks absent without token", () => {
    const prefill = readMatrixLabEnvPrefill((key) => (
      key === "OBSCUR_MATRIX_HS_URL" ? "https://matrix.example" : ""
    ));
    expect(prefill.present).toBe(false);
  });
});
