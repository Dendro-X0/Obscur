/**
 * U95 / #2245 — L-BATCH: composer-transport-status pack (5 slices · one tip).
 * Soft L3 invent not claimed · live mesh Pass not claimed ·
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

describe("U95 composer-transport-status L-BATCH chrome", () => {
  it("pins design · five slices · status wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u95-composer-transport-status-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U95");
    expect(design).toContain("formatComposerTransportPresentCueLabel");
    expect(design).toContain("formatComposerTransportLabelCueLabel");
    expect(design).toContain("formatComposerTransportToneCueLabel");
    expect(design).toContain("formatComposerTransportDetailCueLabel");
    expect(design).toContain("formatComposerTransportOnlineCueLabel");
    expect(design).toContain("#2246");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live mesh\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-transport-present-cue-label.ts",
      "format-composer-transport-label-cue-label.ts",
      "format-composer-transport-tone-cue-label.ts",
      "format-composer-transport-detail-cue-label.ts",
      "format-composer-transport-online-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ComposerTransportPresentCueView.tsx", "pt-composer-transport-present-cue"],
      ["ComposerTransportLabelCueView.tsx", "pt-composer-transport-label-cue"],
      ["ComposerTransportToneCueView.tsx", "pt-composer-transport-tone-cue"],
      ["ComposerTransportDetailCueView.tsx", "pt-composer-transport-detail-cue"],
      ["ComposerTransportOnlineCueView.tsx", "pt-composer-transport-online-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerTransportStatusCue.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerTransportPresentCueView");
    expect(host).toContain("ComposerTransportLabelCueView");
    expect(host).toContain("ComposerTransportToneCueView");
    expect(host).toContain("ComposerTransportDetailCueView");
    expect(host).toContain("ComposerTransportOnlineCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-transport-present-cue");
    expect(css).toContain(".pt-composer-transport-label-cue");
    expect(css).toContain(".pt-composer-transport-tone-cue");
    expect(css).toContain(".pt-composer-transport-detail-cue");
    expect(css).toContain(".pt-composer-transport-online-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
