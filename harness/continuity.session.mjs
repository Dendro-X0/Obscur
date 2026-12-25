#!/usr/bin/env node
process.env.HLV_CAPABILITY_ID = "continuity.session";
process.env.HLV_ADAPTER = "lab";
/* AS3 only — daemon HLV RPC ~15s; M2 home stays Gate A via verify:as3 / cut9 */
process.env.HLV_VITEST_FILES = "src/as3-account-spine-continuity.contract.test.ts";
await import("./hlv-vitest-wrap.mjs");
