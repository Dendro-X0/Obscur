/**
 * U17 / #2146 — L-BATCH: presentational peer presence / last-seen label.
 * Soft L3 invent not claimed · presence sync Pass not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U17 peer presence label chrome", () => {
  it("pins design · L-BATCH · helper · view · home + narrow wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u17-peer-presence-label-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U17");
    expect(design).toContain("formatLastSeenLabel");
    expect(design).toContain("PresenceLabelView");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/presence sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/format-last-seen-label.ts"),
      "utf8",
    );
    expect(helper).toContain("online");
    expect(helper).not.toContain("@/app/features");

    const view = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/PresenceLabelView.tsx"),
      "utf8",
    );
    expect(view).toContain("pt-presence-label");
    expect(view).toContain("data-testid=\"presence-label\"");
    expect(view).not.toContain("@/app/features");

    const narrow = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/NarrowThreadHeader.tsx"),
      "utf8",
    );
    expect(narrow).toContain("PresenceLabelView");
    expect(narrow).toContain("presenceLabel");
    expect(narrow).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("PresenceLabelView");
    expect(home).toContain("formatLastSeenLabel");
    expect(home).toContain("peerLastSeenAtMs");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-presence-label");
    expect(css).toContain("data-tone=\"online\"");
  });
});
