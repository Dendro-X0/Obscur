/**
 * U45 / #2195 — L-BATCH: presentational message-overflow open cue.
 * Soft L3 invent not claimed · delete-for-everyone not claimed · Tor Verified not claimed ·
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

describe("U45 message-overflow open cue chrome", () => {
  it("pins design · L-BATCH · label · cue · overflow menu wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u45-message-overflow-open-cue-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U45");
    expect(design).toContain("formatMessageOverflowOpenCueLabel");
    expect(design).toContain("MessageOverflowOpenCueView");
    expect(design).toContain("#2196");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delete-for-everyone\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(
        REPO_ROOT,
        "apps/desktop-ui/src/private-trust/chrome/format-message-overflow-open-cue-label.ts",
      ),
      "utf8",
    );
    expect(helper).toContain("More menu open");
    expect(helper).not.toContain("@/app/features");

    const cue = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageOverflowOpenCueView.tsx"),
      "utf8",
    );
    expect(cue).toContain("pt-message-overflow-open-cue");
    expect(cue).toContain("data-testid=\"message-overflow-open-cue\"");
    expect(cue).not.toContain("@/app/features");

    const menu = readFileSync(
      join(
        REPO_ROOT,
        "apps/desktop-ui/src/private-trust/chrome/MessageBubbleOverflowMenuView.tsx",
      ),
      "utf8",
    );
    expect(menu).toContain("MessageOverflowOpenCueView");
    expect(menu).toContain("formatMessageOverflowOpenCueLabel");
    expect(menu).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-overflow-open-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
