/**
 * MOP1 / T10 — message overflow + reaction picker densify.
 * Soft L3 invent not claimed · reaction sync Pass false · Pass invent false · MainShell dump false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { MESSAGE_OVERFLOW_POLISH_WAVE1_STAMP } from "./message-overflow-polish-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("MOP1 / T10 message overflow + reaction densify", () => {
  it("stamps mop1 · wires overflow + reaction surfaces · semantic hover · no MainShell", () => {
    expect(MESSAGE_OVERFLOW_POLISH_WAVE1_STAMP).toBe("mop1");

    const overflow = readText("apps/desktop-ui/src/donor/MessageOverflowMenuSurface.tsx");
    expect(overflow).toContain("MESSAGE_OVERFLOW_POLISH_WAVE1_STAMP");
    expect(overflow).toContain("message-overflow-menu-surface--mop1");
    expect(overflow).toContain("pt-message-overflow-panel--mop1");
    expect(overflow).toContain("hover:bg-accent");
    expect(overflow).not.toContain("bg-white");
    expect(overflow).not.toMatch(/from ["']@\/app\/features/);

    const reaction = readText("apps/desktop-ui/src/donor/MessageReactionPickerSurface.tsx");
    expect(reaction).toContain("MESSAGE_OVERFLOW_POLISH_WAVE1_STAMP");
    expect(reaction).toContain("message-reaction-picker-surface--mop1");
    expect(reaction).toContain("bg-card");
    expect(reaction).toContain("border-border");
    expect(reaction).not.toContain("bg-white");
    expect(reaction).not.toContain("bg-zinc-950");
    expect(reaction).not.toMatch(/from ["']@\/app\/features/);

    const bubble = readText("apps/desktop-ui/src/donor/MessageBubbleSurface.tsx");
    expect(bubble).toContain("MessageOverflowMenuSurface");
    expect(bubble).toContain("MessageReactionPickerSurface");
  });

  it("pins MOP1 CSS · no #fff bleach on mop1 panels", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"))).toBe(true);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".pt-message-overflow-panel--mop1");
    expect(css).toContain(".message-reaction-picker-surface--mop1");
    expect(css).not.toMatch(/\.pt-message-overflow-panel--mop1\s*\{[^}]*background:\s*#fff/s);
    expect(css).not.toMatch(/\.message-reaction-picker-surface--mop1\s*\{[^}]*background:\s*#fff/s);
  });
});
