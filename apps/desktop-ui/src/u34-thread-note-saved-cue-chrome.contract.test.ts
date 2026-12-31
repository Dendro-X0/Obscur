/**
 * U34 / #2184 — L-BATCH: presentational thread note saved cue.
 * Soft L3 invent not claimed · note sync Pass not claimed · Tor Verified not claimed ·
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

describe("U34 thread note saved cue chrome", () => {
  it("pins design · L-BATCH · label · cue · Home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u34-thread-note-saved-cue-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U34");
    expect(design).toContain("formatThreadNoteSavedCueLabel");
    expect(design).toContain("ThreadNoteSavedCueView");
    expect(design).toContain("#2185");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/note sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(
        REPO_ROOT,
        "apps/desktop-ui/src/private-trust/chrome/format-thread-note-saved-cue-label.ts",
      ),
      "utf8",
    );
    expect(helper).toContain("Note saved on this device");
    expect(helper).not.toContain("@/app/features");

    const cue = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ThreadNoteSavedCueView.tsx"),
      "utf8",
    );
    expect(cue).toContain("pt-thread-note-saved-cue");
    expect(cue).toContain("data-testid=\"thread-note-saved-cue\"");
    expect(cue).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ThreadNoteSavedCueView");
    expect(home).toContain("formatThreadNoteSavedCueLabel");
    expect(home).toContain("clearThreadNote");
    expect(home).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-note-saved-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
