#!/usr/bin/env node
process.env.HLV_CAPABILITY_ID = "sync.reaction";
process.env.HLV_ADAPTER = "lab";
process.env.HLV_VITEST_FILES = "src/rsp1c-dual-peer-proof.contract.test.ts";
await import("./hlv-vitest-wrap.mjs");
