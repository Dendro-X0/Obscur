/**
 * U29 / #2179 — L-BATCH: presentational thread pinned banner.
 * Soft L3 invent not claimed · pin sync Pass not claimed · Tor Verified not claimed ·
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

describe("U29 thread pinned banner chrome", () => {
  it("pins design · L-BATCH · label · banner · Home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u29-thread-pinned-banner-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U29");
    expect(design).toContain("formatThreadPinnedBannerLabel");
    expect(design).toContain("ThreadPinnedBannerView");
    expect(design).toContain("#2180");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/pin sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/format-thread-pinned-banner-label.ts"),
      "utf8",
    );
    expect(helper).toContain("Pinned on this device");
    expect(helper).not.toContain("@/app/features");

    const banner = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ThreadPinnedBannerView.tsx"),
      "utf8",
    );
    expect(banner).toContain("pt-thread-pinned-banner");
    expect(banner).toContain("data-testid=\"thread-pinned-banner\"");
    expect(banner).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ThreadPinnedBannerView");
    expect(home).toContain("formatThreadPinnedBannerLabel");
    expect(home).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-pinned-banner");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
