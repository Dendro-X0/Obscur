/**
 * U83 / #2233 — L-BATCH: presence-tone pack (5 slices · one tip).
 * Soft L3 invent not claimed · presence sync Pass not claimed ·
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

describe("U83 presence-tone L-BATCH chrome", () => {
  it("pins design · five slices · PresenceLabel wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u83-presence-tone-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U83");
    expect(design).toContain("formatPresenceOnlineCueLabel");
    expect(design).toContain("formatPresenceRecentCueLabel");
    expect(design).toContain("formatPresenceAwayCueLabel");
    expect(design).toContain("formatPresenceOfflineCueLabel");
    expect(design).toContain("formatPresenceUnknownCueLabel");
    expect(design).toContain("#2234");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/presence sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-presence-online-cue-label.ts",
      "format-presence-recent-cue-label.ts",
      "format-presence-away-cue-label.ts",
      "format-presence-offline-cue-label.ts",
      "format-presence-unknown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["PresenceOnlineCueView.tsx", "pt-presence-online-cue"],
      ["PresenceRecentCueView.tsx", "pt-presence-recent-cue"],
      ["PresenceAwayCueView.tsx", "pt-presence-away-cue"],
      ["PresenceOfflineCueView.tsx", "pt-presence-offline-cue"],
      ["PresenceUnknownCueView.tsx", "pt-presence-unknown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const presence = readFileSync(
      join(REPO_ROOT, CHROME, "PresenceLabelView.tsx"),
      "utf8",
    );
    expect(presence).toContain("PresenceOnlineCueView");
    expect(presence).toContain("PresenceRecentCueView");
    expect(presence).toContain("PresenceAwayCueView");
    expect(presence).toContain("PresenceOfflineCueView");
    expect(presence).toContain("PresenceUnknownCueView");
    expect(presence).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-presence-online-cue");
    expect(css).toContain(".pt-presence-recent-cue");
    expect(css).toContain(".pt-presence-away-cue");
    expect(css).toContain(".pt-presence-offline-cue");
    expect(css).toContain(".pt-presence-unknown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
