/**
 * U5 / #2134 — L-BATCH: thread day separators + unread divider chrome.
 * Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U5 thread day + unread chrome", () => {
  it("pins design · L-BATCH · chrome helpers · home wire · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u5-thread-day-unread-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U5");
    expect(design).toContain("buildThreadChromeItems");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const build = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/build-thread-chrome-items.ts"),
      "utf8",
    );
    expect(build).toContain("kind: \"day\"");
    expect(build).toContain("kind: \"unread\"");
    expect(build).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("buildThreadChromeItems");
    expect(home).toContain("ThreadDaySeparatorView");
    expect(home).toContain("UnreadDividerView");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");
  });
});
