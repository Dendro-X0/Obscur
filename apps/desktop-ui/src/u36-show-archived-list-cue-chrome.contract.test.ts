/**
 * U36 / #2186 — L-BATCH: presentational show-archived list cue.
 * Soft L3 invent not claimed · archive sync Pass not claimed · Tor Verified not claimed ·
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

describe("U36 show-archived list cue chrome", () => {
  it("pins design · L-BATCH · label · cue · Home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u36-show-archived-list-cue-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U36");
    expect(design).toContain("formatShowArchivedListCueLabel");
    expect(design).toContain("ShowArchivedListCueView");
    expect(design).toContain("#2187");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/archive sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(
        REPO_ROOT,
        "apps/desktop-ui/src/private-trust/chrome/format-show-archived-list-cue-label.ts",
      ),
      "utf8",
    );
    expect(helper).toContain("Showing archived");
    expect(helper).not.toContain("@/app/features");

    const cue = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ShowArchivedListCueView.tsx"),
      "utf8",
    );
    expect(cue).toContain("pt-show-archived-list-cue");
    expect(cue).toContain("data-testid=\"show-archived-list-cue\"");
    expect(cue).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ShowArchivedListCueView");
    expect(home).toContain("formatShowArchivedListCueLabel");
    expect(home).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-show-archived-list-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
