/**
 * C1 / PHASE-UI-DONOR-CLOSE — presence / jump / composer Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  C1_COMPOSER_REPLY_BAR_SURFACE,
  C1_COMPOSER_TRANSPORT_STATUS_SURFACE,
  C1_CONVERSATION_ROW_PRESENCE_DOT_SURFACE,
  C1_DAY_SEPARATOR_PATH,
  C1_JUMP_PATH,
  C1_JUMP_TO_LATEST_SURFACE,
  C1_NEXT_CUT_ID,
  C1_PRESENCE_DOT_PATH,
  C1_REPLY_BAR_PATH,
  C1_THREAD_DAY_SEPARATOR_SURFACE,
  C1_TRANSPORT_PATH,
  C1_UI_DONOR_CLOSE_PRESENCE_JUMP_COMPOSER_TIP,
} from "./c1-ui-donor-close-presence-jump-composer";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("C1 UI donor-close presence / jump / composer", () => {
  it("pins design · planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/c1-ui-donor-close-presence-jump-composer-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("C1");
    expect(design).toContain("ConversationRowPresenceDotSurface");
    expect(design).toContain("JumpToLatestSurface");
    expect(design).toContain("ThreadDaySeparatorSurface");
    expect(design).toContain("ComposerReplyBarSurface");
    expect(design).toContain("ComposerTransportStatusSurface");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    for (const rel of [
      C1_PRESENCE_DOT_PATH,
      C1_JUMP_PATH,
      C1_DAY_SEPARATOR_PATH,
      C1_REPLY_BAR_PATH,
      C1_TRANSPORT_PATH,
    ]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-c1-donor");
    }

    const row = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/donor/ConversationRowSurface.tsx"),
      "utf8",
    );
    expect(row).toContain("ConversationRowPresenceDotSurface");

    const composer = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx"),
      "utf8",
    );
    expect(composer).toContain("ComposerReplyBarSurface");
    expect(composer).toContain("ComposerTransportStatusSurface");
    expect(composer).not.toContain("ComposerTransportStatusCue");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("JumpToLatestSurface");
    expect(home).not.toContain("JumpToLatestChip");

    const groups = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/GroupsDoor.tsx"),
      "utf8",
    );
    expect(groups).toContain("JumpToLatestSurface");
    expect(groups).toContain("ThreadDaySeparatorSurface");
    expect(groups).not.toContain("JumpToLatestChip");
    expect(groups).not.toContain("ThreadDaySeparatorView");

    expect(C1_UI_DONOR_CLOSE_PRESENCE_JUMP_COMPOSER_TIP).toBe(true);
    expect(C1_CONVERSATION_ROW_PRESENCE_DOT_SURFACE).toBe(true);
    expect(C1_JUMP_TO_LATEST_SURFACE).toBe(true);
    expect(C1_THREAD_DAY_SEPARATOR_SURFACE).toBe(true);
    expect(C1_COMPOSER_REPLY_BAR_SURFACE).toBe(true);
    expect(C1_COMPOSER_TRANSPORT_STATUS_SURFACE).toBe(true);
    expect(C1_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
