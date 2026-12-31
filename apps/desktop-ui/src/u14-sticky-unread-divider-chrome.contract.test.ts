/**
 * U14 / #2143 — L-BATCH: sticky unread divider chrome.
 * Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U14 sticky unread divider chrome", () => {
  it("pins design · L-BATCH · sticky prop · home wire · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u14-sticky-unread-divider-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U14");
    expect(design).toContain("sticky");
    expect(design).toContain("UnreadDividerView");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const view = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/UnreadDividerView.tsx"),
      "utf8",
    );
    expect(view).toContain("sticky");
    expect(view).toContain("pt-thread-unread-divider-sticky");
    expect(view).toContain('data-sticky');
    expect(view).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("UnreadDividerView");
    expect(home).toContain("messageId={firstUnreadMessageId ?? undefined}");
    expect(home).toMatch(/UnreadDividerView[\s\S]*sticky/);
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");

    const css = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/styles.css"),
      "utf8",
    );
    expect(css).toContain(".pt-thread-unread-divider-sticky");
    expect(css).toContain("position: sticky");
  });
});
