/**
 * U31 / #2181 — L-BATCH: presentational thread marked-unread banner.
 * Soft L3 invent not claimed · unread sync Pass not claimed · Tor Verified not claimed ·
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

describe("U31 thread marked-unread banner chrome", () => {
  it("pins design · L-BATCH · label · banner · Home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u31-thread-marked-unread-banner-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U31");
    expect(design).toContain("formatThreadMarkedUnreadBannerLabel");
    expect(design).toContain("ThreadMarkedUnreadBannerView");
    expect(design).toContain("#2182");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/unread sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(
        REPO_ROOT,
        "apps/desktop-ui/src/private-trust/chrome/format-thread-marked-unread-banner-label.ts",
      ),
      "utf8",
    );
    expect(helper).toContain("Marked unread on this device");
    expect(helper).not.toContain("@/app/features");

    const banner = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ThreadMarkedUnreadBannerView.tsx"),
      "utf8",
    );
    expect(banner).toContain("pt-thread-marked-unread-banner");
    expect(banner).toContain("data-testid=\"thread-marked-unread-banner\"");
    expect(banner).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ThreadMarkedUnreadBannerView");
    expect(home).toContain("formatThreadMarkedUnreadBannerLabel");
    expect(home).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-marked-unread-banner");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
