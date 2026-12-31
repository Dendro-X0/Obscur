/**
 * K46 / #2109 — private-trust-engine persistT3Inbound host helper.
 * Soft L3 invent not claimed · Tor Verified not claimed · ≠ live home Pass.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K46 wire persist T3 inbound host helper", () => {
  it("pins design · package helper + export · contracts builder", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k46-wire-persist-t3-inbound-host-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K46");
    expect(design).toContain("persistT3Inbound");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "packages/obscur-private-trust-engine/src/private-trust-t3.ts"),
      "utf8",
    );
    expect(helper).toContain("persistT3Inbound");
    expect(helper).toContain("buildPrivateTrustPersistT3InboundRequest");

    const index = readFileSync(
      join(REPO_ROOT, "packages/obscur-private-trust-engine/src/index.ts"),
      "utf8",
    );
    expect(index).toContain("persistT3Inbound");
    expect(index).toContain("T3InboundPersisted");
  });
});
