/**
 * U6 / PHASE-UI-DONOR — bubble / typing / search hits Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U6_BUBBLE_PATH,
  U6_FROM_U5_NEXT,
  U6_MESSAGE_BUBBLE_SURFACE,
  U6_MESSAGE_SEARCH_HITS_LIST,
  U6_NEXT_CUT_ID,
  U6_SEARCH_HITS_PATH,
  U6_TYPING_INDICATOR_SURFACE,
  U6_TYPING_PATH,
  U6_UI_DONOR_BUBBLE_TYPING_SEARCH_TIP,
} from "./u6-ui-donor-bubble-typing-search";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U6 UI donor bubble / typing / search hits", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u6-ui-donor-bubble-typing-search-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U6");
    expect(design).toContain("MessageBubbleSurface");
    expect(design).toContain("TypingIndicatorSurface");
    expect(design).toContain("MessageSearchHitsList");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV Pass\s*\*\*Pass\*\*/);

    for (const rel of [U6_BUBBLE_PATH, U6_TYPING_PATH, U6_SEARCH_HITS_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-u6-donor");
    }

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("MessageBubbleSurface");
    expect(home).toContain("TypingIndicatorSurface");
    expect(home).not.toContain("MessageBubbleView");
    expect(home).not.toContain("TypingIndicatorView");
    expect(home).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const search = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/search/MessageSearchPanel.tsx"),
      "utf8",
    );
    expect(search).toContain("MessageSearchHitsList");
    expect(search).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    expect(U6_UI_DONOR_BUBBLE_TYPING_SEARCH_TIP).toBe(true);
    expect(U6_MESSAGE_BUBBLE_SURFACE).toBe(true);
    expect(U6_TYPING_INDICATOR_SURFACE).toBe(true);
    expect(U6_MESSAGE_SEARCH_HITS_LIST).toBe(true);
    expect(U6_FROM_U5_NEXT).toBe("NAMED-ASK");
    expect(U6_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
