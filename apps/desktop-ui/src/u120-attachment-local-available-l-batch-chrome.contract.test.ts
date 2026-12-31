/**
 * U120 / #2270 — L-BATCH: attachment-local-available pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · media upload Pass not claimed ·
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

describe("U120 attachment-local-available L-BATCH chrome", () => {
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
        "specs/backend/u120-attachment-local-available-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U120");
    expect(design).toContain("formatAttachmentLocalAvailablePresentCueLabel");
    expect(design).toContain("formatAttachmentLocalAvailableLabelCueLabel");
    expect(design).toContain("formatAttachmentLocalAvailableLocalCueLabel");
    expect(design).toContain("formatAttachmentLocalAvailableVisibleCueLabel");
    expect(design).toContain("formatAttachmentLocalAvailableShownCueLabel");
    expect(design).toContain("#2271");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload\s*\*\*Pass\*\*/);

    const helpers = [
      "format-attachment-local-available-present-cue-label.ts",
      "format-attachment-local-available-label-cue-label.ts",
      "format-attachment-local-available-local-cue-label.ts",
      "format-attachment-local-available-visible-cue-label.ts",
      "format-attachment-local-available-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "AttachmentLocalAvailablePresentCueView.tsx",
        "pt-attachment-local-available-present-cue",
      ],
      [
        "AttachmentLocalAvailableLabelCueView.tsx",
        "pt-attachment-local-available-label-cue",
      ],
      [
        "AttachmentLocalAvailableLocalCueView.tsx",
        "pt-attachment-local-available-local-cue",
      ],
      [
        "AttachmentLocalAvailableVisibleCueView.tsx",
        "pt-attachment-local-available-visible-cue",
      ],
      [
        "AttachmentLocalAvailableShownCueView.tsx",
        "pt-attachment-local-available-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "AttachmentLocalAvailableCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("AttachmentLocalAvailablePresentCueView");
    expect(host).toContain("AttachmentLocalAvailableLabelCueView");
    expect(host).toContain("AttachmentLocalAvailableLocalCueView");
    expect(host).toContain("AttachmentLocalAvailableVisibleCueView");
    expect(host).toContain("AttachmentLocalAvailableShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-attachment-local-available-present-cue");
    expect(css).toContain(".pt-attachment-local-available-label-cue");
    expect(css).toContain(".pt-attachment-local-available-local-cue");
    expect(css).toContain(".pt-attachment-local-available-visible-cue");
    expect(css).toContain(".pt-attachment-local-available-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
