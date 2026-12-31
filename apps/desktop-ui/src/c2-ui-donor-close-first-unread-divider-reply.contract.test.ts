/**
 * C2 / PHASE-UI-DONOR-CLOSE — first-unread / divider / active-reply Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  C2_ACTIVE_REPLY_PATH,
  C2_ACTIVE_REPLY_SUMMARY_SURFACE,
  C2_FIRST_UNREAD_PATH,
  C2_FROM_C1_NEXT,
  C2_JUMP_TO_FIRST_UNREAD_SURFACE,
  C2_NEXT_CUT_ID,
  C2_UI_DONOR_CLOSE_FIRST_UNREAD_DIVIDER_REPLY_TIP,
  C2_UNREAD_DIVIDER_PATH,
  C2_UNREAD_DIVIDER_SURFACE,
} from "./c2-ui-donor-close-first-unread-divider-reply";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("C2 UI donor-close first-unread / divider / active-reply", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/c2-ui-donor-close-first-unread-divider-reply-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("C2");
    expect(design).toContain("JumpToFirstUnreadSurface");
    expect(design).toContain("UnreadDividerSurface");
    expect(design).toContain("ActiveReplySummarySurface");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    for (const rel of [C2_FIRST_UNREAD_PATH, C2_UNREAD_DIVIDER_PATH, C2_ACTIVE_REPLY_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-c2-donor");
    }

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("JumpToFirstUnreadSurface");
    expect(home).toContain("UnreadDividerSurface");
    expect(home).not.toContain("JumpToFirstUnreadChip");
    expect(home).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const composer = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx"),
      "utf8",
    );
    expect(composer).toContain("ActiveReplySummarySurface");
    expect(composer).not.toContain("ActiveReplyCueView");

    const groups = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/GroupsDoor.tsx"),
      "utf8",
    );
    expect(groups).toContain("UnreadDividerSurface");

    expect(C2_UI_DONOR_CLOSE_FIRST_UNREAD_DIVIDER_REPLY_TIP).toBe(true);
    expect(C2_JUMP_TO_FIRST_UNREAD_SURFACE).toBe(true);
    expect(C2_UNREAD_DIVIDER_SURFACE).toBe(true);
    expect(C2_ACTIVE_REPLY_SUMMARY_SURFACE).toBe(true);
    expect(C2_FROM_C1_NEXT).toBe("NAMED-ASK");
    expect(C2_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
