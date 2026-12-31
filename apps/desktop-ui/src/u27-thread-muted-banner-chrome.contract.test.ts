/**
 * U27 / #2177 — L-BATCH: presentational thread muted banner.
 * Soft L3 invent not claimed · mute sync Pass not claimed · Tor Verified not claimed ·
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

describe("U27 thread muted banner chrome", () => {
  it("pins design · L-BATCH · label · banner · Home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u27-thread-muted-banner-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U27");
    expect(design).toContain("formatThreadMutedBannerLabel");
    expect(design).toContain("ThreadMutedBannerView");
    expect(design).toContain("#2178");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/mute sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/format-thread-muted-banner-label.ts"),
      "utf8",
    );
    expect(helper).toContain("Notifications muted");
    expect(helper).not.toContain("@/app/features");

    const banner = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ThreadMutedBannerView.tsx"),
      "utf8",
    );
    expect(banner).toContain("pt-thread-muted-banner");
    expect(banner).toContain("data-testid=\"thread-muted-banner\"");
    expect(banner).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ThreadMutedBannerView");
    expect(home).toContain("formatThreadMutedBannerLabel");
    expect(home).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-muted-banner");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
