/**
 * SJ1 / T13 — search hit / jump densify.
 * Soft L3 invent not claimed · cloud search Pass false · Pass invent false · MainShell dump false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SEARCH_JUMP_POLISH_WAVE1_CLOUD_SEARCH_PASS,
  SEARCH_JUMP_POLISH_WAVE1_PASS_INVENT,
  SEARCH_JUMP_POLISH_WAVE1_STAMP,
} from "./search-jump-polish-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SJ1 / T13 search hit + jump densify", () => {
  it("stamps sj1 · wires hits + jump chips + panel · EmptyState · invent demoted", () => {
    expect(SEARCH_JUMP_POLISH_WAVE1_STAMP).toBe("sj1");
    expect(SEARCH_JUMP_POLISH_WAVE1_PASS_INVENT).toBe(false);
    expect(SEARCH_JUMP_POLISH_WAVE1_CLOUD_SEARCH_PASS).toBe(false);

    const hits = readText("apps/desktop-ui/src/donor/MessageSearchHitsList.tsx");
    expect(hits).toContain("SEARCH_JUMP_POLISH_WAVE1_STAMP");
    expect(hits).toContain("message-search-hits-list--${SEARCH_JUMP_POLISH_WAVE1_STAMP}");
    expect(hits).toContain("EmptyState");
    expect(hits).toContain("type=\"search\"");
    expect(hits).toContain("border-border");
    expect(hits).toContain("showEmpty");
    expect(hits).not.toMatch(/from ["']@\/app\/features/);

    const latest = readText("apps/desktop-ui/src/donor/JumpToLatestSurface.tsx");
    expect(latest).toContain("jump-to-latest-surface--${SEARCH_JUMP_POLISH_WAVE1_STAMP}");
    expect(latest).toContain("bg-card");
    expect(latest).toContain("border-border");

    const unread = readText("apps/desktop-ui/src/donor/JumpToFirstUnreadSurface.tsx");
    expect(unread).toContain("jump-to-first-unread-surface--${SEARCH_JUMP_POLISH_WAVE1_STAMP}");
    expect(unread).toContain("bg-card");

    const panel = readText("apps/desktop-ui/src/search/MessageSearchPanel.tsx");
    expect(panel).toContain("message-search-panel--${SEARCH_JUMP_POLISH_WAVE1_STAMP}");
    expect(panel).toContain("showEmpty");
    expect(panel).toContain("Search on this device");
    expect(panel).toMatch(/sr-only[\s\S]*message-search-honesty|message-search-honesty[\s\S]*sr-only/);
    expect(panel).not.toMatch(/from ["']@\/app\/features/);

    const tip = "docs/handoffs/session-checkpoint-2026-12-12-search-jump-polish-wave1.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("sj1");
  });

  it("pins SJ1 CSS · semantic card/border · no #fff bleach", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".message-search-hits-list--sj1");
    expect(css).toContain(".message-search-hits-row--sj1");
    expect(css).toContain(".jump-to-latest-surface--sj1");
    expect(css).toContain("var(--card)");
    expect(css).toContain("var(--border)");
    expect(css).not.toMatch(/\.message-search-hits-list--sj1\s*\{[^}]*background:\s*#fff/s);
    expect(css).not.toMatch(/\.jump-to-latest-surface--sj1[^{]*\{[^}]*background:\s*#fff/s);
  });
});
