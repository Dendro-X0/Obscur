import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runMultipartySyncLabSoak } from "./groups/linked-lab-joined-groups";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5k multiparty sync L1 contract", () => {
  it("design locks L1 linked lab · Pass not claimed", () => {
    const design = readText("specs/backend/r5k-multiparty-sync-l1-design-2026-11.md");
    expect(design).toContain("createLinkedLabJoinedGroupsPair");
    expect(design).toContain("multipartySyncClaimable false");
    expect(design).toMatch(/Pass not claimed|not claimed/i);
  });

  it("soak never flips multipartySyncClaimable", async () => {
    const result = await runMultipartySyncLabSoak();
    expect(result.ok).toBe(true);
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
