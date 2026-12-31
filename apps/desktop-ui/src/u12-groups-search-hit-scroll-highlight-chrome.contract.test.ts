/**
 * U12 / #2141 — L-BATCH: Groups search-hit scroll + highlight chrome.
 * Soft L3 invent not claimed · multiparty sync Pass not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U12 Groups search-hit scroll + highlight chrome", () => {
  it("pins design · L-BATCH · scroll helper · GroupsDoor · home wire · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u12-groups-search-hit-scroll-highlight-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U12");
    expect(design).toContain("scrollGroupThreadMessageIntoView");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/scroll-message-into-view.ts"),
      "utf8",
    );
    expect(helper).toContain("scrollGroupThreadMessageIntoView");
    expect(helper).toContain("groups-thread-message");
    expect(helper).not.toContain("@/app/features");

    const door = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/GroupsDoor.tsx"),
      "utf8",
    );
    expect(door).toContain("scrollGroupThreadMessageIntoView");
    expect(door).toContain("pendingHighlightEventId");
    expect(door).toContain("groups-thread-message-highlighted");
    expect(door).not.toContain("@/app/features");
    expect(door).not.toContain("MessagingProvider");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("pendingGroupHighlightEventId");
    expect(home).toContain("pendingHighlightEventId={pendingGroupHighlightEventId}");
    expect(home).not.toContain("@/app/features");
  });
});
