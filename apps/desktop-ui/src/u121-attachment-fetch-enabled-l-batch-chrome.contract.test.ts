/**
 * U121 / #2271 — L-BATCH: attachment-fetch-enabled pack (5 slices · one tip).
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

describe("U121 attachment-fetch-enabled L-BATCH chrome", () => {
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
        "specs/backend/u121-attachment-fetch-enabled-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U121");
    expect(design).toContain("formatAttachmentFetchEnabledPresentCueLabel");
    expect(design).toContain("formatAttachmentFetchEnabledLabelCueLabel");
    expect(design).toContain("formatAttachmentFetchEnabledEnabledCueLabel");
    expect(design).toContain("formatAttachmentFetchEnabledVisibleCueLabel");
    expect(design).toContain("formatAttachmentFetchEnabledShownCueLabel");
    expect(design).toContain("#2272");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload\s*\*\*Pass\*\*/);

    const helpers = [
      "format-attachment-fetch-enabled-present-cue-label.ts",
      "format-attachment-fetch-enabled-label-cue-label.ts",
      "format-attachment-fetch-enabled-enabled-cue-label.ts",
      "format-attachment-fetch-enabled-visible-cue-label.ts",
      "format-attachment-fetch-enabled-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "AttachmentFetchEnabledPresentCueView.tsx",
        "pt-attachment-fetch-enabled-present-cue",
      ],
      [
        "AttachmentFetchEnabledLabelCueView.tsx",
        "pt-attachment-fetch-enabled-label-cue",
      ],
      [
        "AttachmentFetchEnabledEnabledCueView.tsx",
        "pt-attachment-fetch-enabled-enabled-cue",
      ],
      [
        "AttachmentFetchEnabledVisibleCueView.tsx",
        "pt-attachment-fetch-enabled-visible-cue",
      ],
      [
        "AttachmentFetchEnabledShownCueView.tsx",
        "pt-attachment-fetch-enabled-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "AttachmentFetchEnabledCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("AttachmentFetchEnabledPresentCueView");
    expect(host).toContain("AttachmentFetchEnabledLabelCueView");
    expect(host).toContain("AttachmentFetchEnabledEnabledCueView");
    expect(host).toContain("AttachmentFetchEnabledVisibleCueView");
    expect(host).toContain("AttachmentFetchEnabledShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-attachment-fetch-enabled-present-cue");
    expect(css).toContain(".pt-attachment-fetch-enabled-label-cue");
    expect(css).toContain(".pt-attachment-fetch-enabled-enabled-cue");
    expect(css).toContain(".pt-attachment-fetch-enabled-visible-cue");
    expect(css).toContain(".pt-attachment-fetch-enabled-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
