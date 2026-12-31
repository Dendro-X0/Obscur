/**
 * U22 / #2172 — L-BATCH: presentational composer transport / relay status cue.
 * Soft L3 invent not claimed · live mesh Pass not claimed · Tor Verified not claimed ·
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

describe("U22 composer transport status cue chrome", () => {
  it("pins design · L-BATCH · format · cue · composer + home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u22-composer-transport-status-cue-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U22");
    expect(design).toContain("formatComposerRelayStatusLabel");
    expect(design).toContain("ComposerTransportStatusCue");
    expect(design).toContain("#2173");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live mesh Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/format-composer-relay-status-label.ts"),
      "utf8",
    );
    expect(helper).toContain("openCount");
    expect(helper).toContain("live open unknown");
    expect(helper).not.toContain("@/app/features");

    const cue = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/donor/ComposerTransportStatusSurface.tsx"),
      "utf8",
    );
    expect(cue).toContain("pt-composer-transport-status");
    expect(cue).toContain("data-testid=\"composer-transport-status\"");
    expect(cue).not.toContain("@/app/features");

    const composer = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx"),
      "utf8",
    );
    expect(composer).toContain("ComposerTransportStatusSurface");
    expect(composer).toContain("transportStatus");
    expect(composer).not.toContain("ComposerTransportStatusCue");
    expect(composer).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("composerTransportStatus");
    expect(home).toContain("formatComposerRelayStatusLabel");
    expect(home).toContain("openCount: null");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-transport-status");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
