#!/usr/bin/env node
process.env.HLV_CAPABILITY_ID = "sync.friend-face";
process.env.HLV_ADAPTER = "lab";
process.env.HLV_VITEST_FILES = [
  "src/settings/friend-code-device-claims.test.ts",
  "src/discovery/discovery-relay-face-dr1.test.ts",
].join(",");
await import("./hlv-vitest-wrap.mjs");
