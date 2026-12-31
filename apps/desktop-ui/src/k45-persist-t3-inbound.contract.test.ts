/**
 * K45 / #2108 — privateTrust.persistT3Inbound on IPC freeze + contracts builder.
 * Soft L3 invent not claimed · Tor Verified not claimed · ≠ live home Pass.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K36_PRIVATE_TRUST_METHODS } from "./k36-remaster-ipc-consumer-allowlist";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K45 persist T3 inbound", () => {
  it("pins design · IPC allowlist · contracts builder", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k45-persist-t3-inbound-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K45");
    expect(design).toContain("persist_t3_inbound");
    expect(design).toContain("persistT3Inbound");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    expect(K36_PRIVATE_TRUST_METHODS).toContain("persistT3Inbound");

    const contracts = readFileSync(
      join(REPO_ROOT, "packages/obscur-engine-contracts/src/private-trust-engine-methods.ts"),
      "utf8",
    );
    expect(contracts).toContain("persistT3Inbound");
    expect(contracts).toContain("buildPrivateTrustPersistT3InboundRequest");

    const pipeline = readFileSync(
      join(REPO_ROOT, "packages/libobscur/src/protocol/e2ee/t3_hdc_pipeline.rs"),
      "utf8",
    );
    expect(pipeline).toContain("persist_t3_inbound");
    expect(pipeline).toContain("open_t3_hdc_envelope");
    expect(pipeline).toContain("dr_session missing");
  });
});
