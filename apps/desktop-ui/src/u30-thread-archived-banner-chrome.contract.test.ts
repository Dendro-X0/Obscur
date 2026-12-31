/**
 * U30 / #2180 — L-BATCH: presentational thread archived banner.
 * Soft L3 invent not claimed · archive sync Pass not claimed · Tor Verified not claimed ·
 * MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U30 thread archived banner chrome", () => {
  it("pins design · L-BATCH · label · banner · Home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u30-thread-archived-banner-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U30");
    expect(design).toContain("formatThreadArchivedBannerLabel");
    expect(design).toContain("ThreadArchivedBannerView");
    expect(design).toContain("#2181");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/archive sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/format-thread-archived-banner-label.ts"),
      "utf8",
    );
    expect(helper).toContain("Archived on this device");
    expect(helper).not.toContain("@/app/features");

    const banner = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ThreadArchivedBannerView.tsx"),
      "utf8",
    );
    expect(banner).toContain("pt-thread-archived-banner");
    expect(banner).toContain("data-testid=\"thread-archived-banner\"");
    expect(banner).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ThreadArchivedBannerView");
    expect(home).toContain("formatThreadArchivedBannerLabel");
    expect(home).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-archived-banner");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
