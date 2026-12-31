/**
 * U53 / #2203 — L-BATCH: presentational delete-local-busy cue.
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

describe("U53 delete-local-busy cue chrome", () => {
  it("pins design · L-BATCH · label · cue · bubble wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u53-delete-local-busy-cue-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U53");
    expect(design).toContain("formatDeleteLocalBusyCueLabel");
    expect(design).toContain("DeleteLocalBusyCueView");
    expect(design).toContain("#2204");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delete-for-everyone\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(
        REPO_ROOT,
        "apps/desktop-ui/src/private-trust/chrome/format-delete-local-busy-cue-label.ts",
      ),
      "utf8",
    );
    expect(helper).toContain("Deleting…");
    expect(helper).not.toContain("@/app/features");

    const cue = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/DeleteLocalBusyCueView.tsx"),
      "utf8",
    );
    expect(cue).toContain("pt-delete-local-busy-cue");
    expect(cue).toContain("data-testid=\"delete-local-busy-cue\"");
    expect(cue).not.toContain("@/app/features");

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx"),
      "utf8",
    );
    expect(bubble).toContain("DeleteLocalBusyCueView");
    expect(bubble).toContain("formatDeleteLocalBusyCueLabel");
    expect(bubble).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-delete-local-busy-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
