import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.contract.test.ts", "src/**/*.test.ts"],
    // V2 retired Auth/TitleBar Copy presence pins (cue-mine ≠ product face).
    exclude: [
      "**/node_modules/**",
      "src/_cue_retired_v2/**",
      "src/_cue_retired_v3/**",
      "src/_cue_retired_v4/**",
      "src/_cue_retired_v5/**",
      "src/_cue_retired_v6/**",
      "src/_cue_retired_cv1/**",
      "src/_cue_retired_nf1/**",
      "src/_cue_retired_fp1/**",
      "src/_cue_retired_rp1/**",
    ],
  },
});
