/**
 * U8 / #2137 — L-BATCH: Groups day separators · jump-latest · joined meta time.
 * Soft L3 invent not claimed · multiparty sync Pass not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U8 Groups day / jump-latest / meta chrome", () => {
  it("pins design · L-BATCH · adapter · GroupsDoor wire · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u8-groups-day-jump-meta-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U8");
    expect(design).toContain("toGroupThreadChromeMessages");
    expect(design).toContain("JumpToLatestChip");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty sync Pass\s*\*\*Pass\*\*/);

    const adapter = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/to-group-thread-chrome-messages.ts"),
      "utf8",
    );
    expect(adapter).toContain("sentAtUnixMs");
    expect(adapter).not.toContain("@/app/features");

    const door = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/GroupsDoor.tsx"),
      "utf8",
    );
    expect(door).toContain("buildThreadChromeItems");
    expect(door).toContain("ThreadDaySeparatorView");
    expect(door).toContain("JumpToLatestChip");
    expect(door).toContain("isNearThreadBottom");
    expect(door).toContain("groups-joined-row-meta-time");
    expect(door).toContain("toGroupThreadChromeMessages");
    expect(door).not.toContain("@/app/features");
    expect(door).not.toContain("MessagingProvider");
  });
});
