/**
 * U12 / PHASE-UI-DONOR — archived / marked-unread / scope summary Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U12_ARCHIVED_PATH,
  U12_CONVERSATION_LIST_ACTIVE_SCOPE_SUMMARY_SURFACE,
  U12_FROM_U11_NEXT,
  U12_MARKED_UNREAD_PATH,
  U12_NEXT_CUT_ID,
  U12_SCOPE_SUMMARY_PATH,
  U12_THREAD_ARCHIVED_BANNER_SURFACE,
  U12_THREAD_MARKED_UNREAD_BANNER_SURFACE,
  U12_UI_DONOR_ARCHIVED_UNREAD_SCOPE_SUMMARY_TIP,
} from "./u12-ui-donor-archived-unread-scope-summary";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U12 UI donor archived / marked-unread / scope summary", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u12-ui-donor-archived-unread-scope-summary-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U12");
    expect(design).toContain("ThreadArchivedBannerSurface");
    expect(design).toContain("ThreadMarkedUnreadBannerSurface");
    expect(design).toContain("ConversationListActiveScopeSummarySurface");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV Pass\s*\*\*Pass\*\*/);

    for (const rel of [U12_ARCHIVED_PATH, U12_MARKED_UNREAD_PATH, U12_SCOPE_SUMMARY_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-u12-donor");
    }

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ThreadArchivedBannerSurface");
    expect(home).toContain("ThreadMarkedUnreadBannerSurface");
    expect(home).toContain("ConversationListActiveScopeSummarySurface");
    expect(home).not.toContain("ThreadArchivedBannerView");
    expect(home).not.toContain("ThreadMarkedUnreadBannerView");
    expect(home).not.toContain("ConversationListActiveScopeSummaryView");
    expect(home).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    expect(U12_UI_DONOR_ARCHIVED_UNREAD_SCOPE_SUMMARY_TIP).toBe(true);
    expect(U12_THREAD_ARCHIVED_BANNER_SURFACE).toBe(true);
    expect(U12_THREAD_MARKED_UNREAD_BANNER_SURFACE).toBe(true);
    expect(U12_CONVERSATION_LIST_ACTIVE_SCOPE_SUMMARY_SURFACE).toBe(true);
    expect(U12_FROM_U11_NEXT).toBe("NAMED-ASK");
    expect(U12_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
