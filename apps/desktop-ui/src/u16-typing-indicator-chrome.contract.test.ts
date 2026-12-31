/**
 * U16 / #2145 — L-BATCH: presentational typing indicator above composer.
 * Soft L3 invent not claimed · typing sync Pass not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U16 typing indicator chrome", () => {
  it("pins design · L-BATCH · label helper · view · home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u16-typing-indicator-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U16");
    expect(design).toContain("formatTypingIndicatorLabel");
    expect(design).toContain("TypingIndicatorView");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/typing sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/format-typing-indicator-label.ts"),
      "utf8",
    );
    expect(helper).toContain("is typing");
    expect(helper).not.toContain("@/app/features");

    const view = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/TypingIndicatorView.tsx"),
      "utf8",
    );
    expect(view).toContain("pt-typing-indicator");
    expect(view).toContain("data-testid=\"typing-indicator\"");
    expect(view).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("TypingIndicatorView");
    expect(home).toContain("formatTypingIndicatorLabel");
    expect(home).toContain("peerTypingLabel");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-typing-indicator");
    expect(css).toContain("pt-typing-dot-pulse");
  });
});
