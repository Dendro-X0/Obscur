#!/usr/bin/env node
/** Lab dual-peer DM Gate B — ≠ native relay · remasterTrustCrmUsesLab residual. */
process.env.HLV_CAPABILITY_ID = "sync.dm.roundtrip";
process.env.HLV_ADAPTER = "lab";
process.env.HLV_VITEST_FILES = "src/private-trust/trusted-peer-dm-delivery.proof.test.ts";
await import("./hlv-vitest-wrap.mjs");
