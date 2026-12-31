/**
 * U18 / #2157 — L-BATCH: presentational edited message indicator.
 * Soft L3 invent not claimed · edit sync Pass not claimed · Tor Verified not claimed ·
 * B3/B4 Pass not claimed · backend complete not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U18 edited message indicator chrome", () => {
  it("pins design · L-BATCH · helper · view · bubble + home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u18-edited-message-indicator-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U18");
    expect(design).toContain("formatEditedLabel");
    expect(design).toContain("EditedLabelView");
    expect(design).toContain("#2158");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/edit sync Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/format-edited-label.ts"),
      "utf8",
    );
    expect(helper).toContain("edited");
    expect(helper).not.toContain("@/app/features");

    const view = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/EditedLabelView.tsx"),
      "utf8",
    );
    expect(view).toContain("pt-edited-label");
    expect(view).toContain("data-testid=\"edited-label\"");
    expect(view).not.toContain("@/app/features");

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx"),
      "utf8",
    );
    expect(bubble).toContain("EditedLabelView");
    expect(bubble).toContain("editedAtUnixMs");
    expect(bubble).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("editedAtUnixMs={message.editedAtUnixMs}");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-edited-label");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
