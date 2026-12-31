/**
 * U119 / #2269 — L-BATCH: attachment-pointer pack (5 slices · one tip).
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

describe("U119 attachment-pointer L-BATCH chrome", () => {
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
        "specs/backend/u119-attachment-pointer-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U119");
    expect(design).toContain("formatAttachmentPointerPresentCueLabel");
    expect(design).toContain("formatAttachmentPointerLabelCueLabel");
    expect(design).toContain("formatAttachmentPointerPointerCueLabel");
    expect(design).toContain("formatAttachmentPointerVisibleCueLabel");
    expect(design).toContain("formatAttachmentPointerShownCueLabel");
    expect(design).toContain("#2270");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload\s*\*\*Pass\*\*/);

    const helpers = [
      "format-attachment-pointer-present-cue-label.ts",
      "format-attachment-pointer-label-cue-label.ts",
      "format-attachment-pointer-pointer-cue-label.ts",
      "format-attachment-pointer-visible-cue-label.ts",
      "format-attachment-pointer-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["AttachmentPointerPresentCueView.tsx", "pt-attachment-pointer-present-cue"],
      ["AttachmentPointerLabelCueView.tsx", "pt-attachment-pointer-label-cue"],
      ["AttachmentPointerPointerCueView.tsx", "pt-attachment-pointer-pointer-cue"],
      ["AttachmentPointerVisibleCueView.tsx", "pt-attachment-pointer-visible-cue"],
      ["AttachmentPointerShownCueView.tsx", "pt-attachment-pointer-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "AttachmentPointerCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("AttachmentPointerPresentCueView");
    expect(host).toContain("AttachmentPointerLabelCueView");
    expect(host).toContain("AttachmentPointerPointerCueView");
    expect(host).toContain("AttachmentPointerVisibleCueView");
    expect(host).toContain("AttachmentPointerShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-attachment-pointer-present-cue");
    expect(css).toContain(".pt-attachment-pointer-label-cue");
    expect(css).toContain(".pt-attachment-pointer-pointer-cue");
    expect(css).toContain(".pt-attachment-pointer-visible-cue");
    expect(css).toContain(".pt-attachment-pointer-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
