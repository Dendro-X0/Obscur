/**
 * U143 / #2293 — L-BATCH: message-relative-timestamp pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · clock sync Pass not claimed ·
 * Tor Verified not claimed · MainShell not claimed · MessageBubble single-cue tips closed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const CHROME = "apps/desktop-ui/src/private-trust/chrome";

describe("U143 message-relative-timestamp L-BATCH chrome", () => {
  it("pins design · five slices · cue wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u143-message-relative-timestamp-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U143");
    expect(design).toContain("formatMessageRelativeTimestampPresentCueLabel");
    expect(design).toContain("formatMessageRelativeTimestampLabelCueLabel");
    expect(design).toContain("formatMessageRelativeTimestampActiveCueLabel");
    expect(design).toContain("formatMessageRelativeTimestampVisibleCueLabel");
    expect(design).toContain("formatMessageRelativeTimestampShownCueLabel");
    expect(design).toContain("#2294");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/clock sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-message-relative-timestamp-present-cue-label.ts",
      "format-message-relative-timestamp-label-cue-label.ts",
      "format-message-relative-timestamp-active-cue-label.ts",
      "format-message-relative-timestamp-visible-cue-label.ts",
      "format-message-relative-timestamp-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "MessageRelativeTimestampPresentCueView.tsx",
        "pt-message-relative-timestamp-present-cue",
      ],
      [
        "MessageRelativeTimestampLabelCueView.tsx",
        "pt-message-relative-timestamp-label-cue",
      ],
      [
        "MessageRelativeTimestampActiveCueView.tsx",
        "pt-message-relative-timestamp-active-cue",
      ],
      [
        "MessageRelativeTimestampVisibleCueView.tsx",
        "pt-message-relative-timestamp-visible-cue",
      ],
      [
        "MessageRelativeTimestampShownCueView.tsx",
        "pt-message-relative-timestamp-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "MessageRelativeTimestampCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("MessageRelativeTimestampPresentCueView");
    expect(host).toContain("MessageRelativeTimestampLabelCueView");
    expect(host).toContain("MessageRelativeTimestampActiveCueView");
    expect(host).toContain("MessageRelativeTimestampVisibleCueView");
    expect(host).toContain("MessageRelativeTimestampShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-relative-timestamp-present-cue");
    expect(css).toContain(".pt-message-relative-timestamp-label-cue");
    expect(css).toContain(".pt-message-relative-timestamp-active-cue");
    expect(css).toContain(".pt-message-relative-timestamp-visible-cue");
    expect(css).toContain(".pt-message-relative-timestamp-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
