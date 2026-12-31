/**
 * U7 / PHASE-UI-DONOR — doors / presence / scope Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U7_CONVERSATION_LIST_SCOPE_BAR,
  U7_DOORS_RAIL_PATH,
  U7_FROM_U6_NEXT,
  U7_NEXT_CUT_ID,
  U7_PRESENCE_LABEL_SURFACE,
  U7_PRESENCE_PATH,
  U7_PRODUCT_DOORS_RAIL,
  U7_SCOPE_BAR_PATH,
  U7_UI_DONOR_DOORS_PRESENCE_SCOPE_TIP,
} from "./u7-ui-donor-doors-presence-scope";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U7 UI donor doors / presence / scope", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u7-ui-donor-doors-presence-scope-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U7");
    expect(design).toContain("ProductDoorsRail");
    expect(design).toContain("PresenceLabelSurface");
    expect(design).toContain("ConversationListScopeBar");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV Pass\s*\*\*Pass\*\*/);

    for (const rel of [U7_DOORS_RAIL_PATH, U7_PRESENCE_PATH, U7_SCOPE_BAR_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-u7-donor");
    }

    const doors = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/product/ProductDoors.tsx"),
      "utf8",
    );
    expect(doors).toContain("ProductDoorsRail");
    expect(doors).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("PresenceLabelSurface");
    expect(home).toContain("ConversationListScopeBar");
    expect(home).not.toContain("PresenceLabelView");
    expect(home).not.toContain("ConversationListScopeChipsView");
    expect(home).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    expect(U7_UI_DONOR_DOORS_PRESENCE_SCOPE_TIP).toBe(true);
    expect(U7_PRODUCT_DOORS_RAIL).toBe(true);
    expect(U7_PRESENCE_LABEL_SURFACE).toBe(true);
    expect(U7_CONVERSATION_LIST_SCOPE_BAR).toBe(true);
    expect(U7_FROM_U6_NEXT).toBe("NAMED-ASK");
    expect(U7_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
