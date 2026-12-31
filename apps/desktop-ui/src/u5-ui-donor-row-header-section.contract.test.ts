/**
 * U5 / PHASE-UI-DONOR — row / header / section Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U5_CONVERSATION_LIST_SECTION_HEADER,
  U5_CONVERSATION_ROW_SURFACE,
  U5_FROM_U4_NEXT,
  U5_NEXT_CUT_ID,
  U5_ROW_SURFACE_PATH,
  U5_SECTION_HEADER_PATH,
  U5_THREAD_HEADER_BAR,
  U5_THREAD_HEADER_PATH,
  U5_UI_DONOR_ROW_HEADER_SECTION_TIP,
} from "./u5-ui-donor-row-header-section";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U5 UI donor row / header / section", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u5-ui-donor-row-header-section-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U5");
    expect(design).toContain("ConversationRowSurface");
    expect(design).toContain("ThreadHeaderBar");
    expect(design).toContain("ConversationListSectionHeader");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV Pass\s*\*\*Pass\*\*/);

    for (const rel of [U5_ROW_SURFACE_PATH, U5_THREAD_HEADER_PATH, U5_SECTION_HEADER_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-u5-donor");
    }

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ConversationRowSurface");
    expect(home).toContain("ThreadHeaderBar");
    expect(home).toContain("ConversationListSectionHeader");
    expect(home).not.toContain("ConversationRowView");
    expect(home).not.toContain("NarrowThreadHeader");
    expect(home).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    expect(U5_UI_DONOR_ROW_HEADER_SECTION_TIP).toBe(true);
    expect(U5_CONVERSATION_ROW_SURFACE).toBe(true);
    expect(U5_THREAD_HEADER_BAR).toBe(true);
    expect(U5_CONVERSATION_LIST_SECTION_HEADER).toBe(true);
    expect(U5_FROM_U4_NEXT).toBe("NAMED-ASK");
    expect(U5_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
