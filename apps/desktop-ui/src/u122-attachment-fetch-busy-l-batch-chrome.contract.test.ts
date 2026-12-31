/**
 * U122 / #2272 — L-BATCH: attachment-fetch-busy pack (5 slices · one tip).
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

describe("U122 attachment-fetch-busy L-BATCH chrome", () => {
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
        "specs/backend/u122-attachment-fetch-busy-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U122");
    expect(design).toContain("formatAttachmentFetchBusyPresentCueLabel");
    expect(design).toContain("formatAttachmentFetchBusyLabelCueLabel");
    expect(design).toContain("formatAttachmentFetchBusyBusyCueLabel");
    expect(design).toContain("formatAttachmentFetchBusyVisibleCueLabel");
    expect(design).toContain("formatAttachmentFetchBusyShownCueLabel");
    expect(design).toContain("#2273");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload\s*\*\*Pass\*\*/);

    const helpers = [
      "format-attachment-fetch-busy-present-cue-label.ts",
      "format-attachment-fetch-busy-label-cue-label.ts",
      "format-attachment-fetch-busy-busy-cue-label.ts",
      "format-attachment-fetch-busy-visible-cue-label.ts",
      "format-attachment-fetch-busy-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["AttachmentFetchBusyPresentCueView.tsx", "pt-attachment-fetch-busy-present-cue"],
      ["AttachmentFetchBusyLabelCueView.tsx", "pt-attachment-fetch-busy-label-cue"],
      ["AttachmentFetchBusyBusyCueView.tsx", "pt-attachment-fetch-busy-busy-cue"],
      ["AttachmentFetchBusyVisibleCueView.tsx", "pt-attachment-fetch-busy-visible-cue"],
      ["AttachmentFetchBusyShownCueView.tsx", "pt-attachment-fetch-busy-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "AttachmentFetchBusyCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("AttachmentFetchBusyPresentCueView");
    expect(host).toContain("AttachmentFetchBusyLabelCueView");
    expect(host).toContain("AttachmentFetchBusyBusyCueView");
    expect(host).toContain("AttachmentFetchBusyVisibleCueView");
    expect(host).toContain("AttachmentFetchBusyShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-attachment-fetch-busy-present-cue");
    expect(css).toContain(".pt-attachment-fetch-busy-label-cue");
    expect(css).toContain(".pt-attachment-fetch-busy-busy-cue");
    expect(css).toContain(".pt-attachment-fetch-busy-visible-cue");
    expect(css).toContain(".pt-attachment-fetch-busy-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
