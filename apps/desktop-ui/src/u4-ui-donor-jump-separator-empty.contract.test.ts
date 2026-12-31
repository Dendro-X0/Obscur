/**
 * U4 / PHASE-UI-DONOR — jump / separator / empty Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 * Distinct from historic u4-demo-face tip.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U4_EMPTY_SURFACE_PATH,
  U4_EMPTY_THREAD_SURFACE,
  U4_FROM_U3_NEXT,
  U4_JUMP_STACK_PATH,
  U4_NEXT_CUT_ID,
  U4_SEPARATOR_PATH,
  U4_THREAD_CHROME_SEPARATOR,
  U4_THREAD_JUMP_CHIP_STACK,
  U4_UI_DONOR_JUMP_SEPARATOR_EMPTY_TIP,
} from "./u4-ui-donor-jump-separator-empty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U4 UI donor jump / separator / empty", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u4-ui-donor-jump-separator-empty-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U4");
    expect(design).toContain("ThreadJumpChipStack");
    expect(design).toContain("ThreadChromeSeparatorView");
    expect(design).toContain("EmptyThreadSurface");
    expect(design).toContain("u4-ui-donor");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV Pass\s*\*\*Pass\*\*/);

    for (const rel of [U4_JUMP_STACK_PATH, U4_SEPARATOR_PATH, U4_EMPTY_SURFACE_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-u4-donor");
    }

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ThreadJumpChipStack");
    expect(home).toContain("ThreadChromeSeparatorView");
    expect(home).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const empty = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/EmptyThreadView.tsx"),
      "utf8",
    );
    expect(empty).toContain("EmptyThreadSurface");
    expect(empty).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    expect(U4_UI_DONOR_JUMP_SEPARATOR_EMPTY_TIP).toBe(true);
    expect(U4_THREAD_JUMP_CHIP_STACK).toBe(true);
    expect(U4_THREAD_CHROME_SEPARATOR).toBe(true);
    expect(U4_EMPTY_THREAD_SURFACE).toBe(true);
    expect(U4_FROM_U3_NEXT).toBe("NAMED-ASK");
    expect(U4_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
