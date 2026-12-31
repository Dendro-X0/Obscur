import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR8,
  HUMAN_FIRST_HFR8_COMPOSER_PLACEHOLDER,
  HUMAN_FIRST_HFR8_EMPTY_LEDE,
  HUMAN_FIRST_HFR8_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR8_NAMED_ASK,
  HUMAN_FIRST_HFR8_OWNER,
  HUMAN_FIRST_HFR8_PASS_INVENT,
  HUMAN_FIRST_HFR8_PROOF_GATE,
  HUMAN_FIRST_HFR8_TITLEBAR_FALLBACK_NAME,
} from "./human-first-remaster-hfr8";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR8 · product messenger stranger shell · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr8-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr8.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("HFR8");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr8");
    expect(readText(spec)).toContain("protocol chips");
    expect(readText(spec)).toContain("H-dc");
    expect(HUMAN_FIRST_HFR8).toBe(true);
    expect(HUMAN_FIRST_HFR8_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR8_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR8_NAMED_ASK).toBe("human-first-remaster HFR8");
    expect(HUMAN_FIRST_HFR8_PROOF_GATE).toBe("verify:human-first-remaster-hfr8");
    expect(HUMAN_FIRST_HFR8_OWNER).toContain("PrivateTrustHome");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr8");
  });

  it("wires stranger demotions · human empty · composer gate · titlebar You", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("HUMAN_FIRST_HFR8_COMPOSER_PLACEHOLDER");
    expect(home).toContain("demoFace={props.demoFace}");
    expect(home).toContain("activeConversationId || props.demoFace !== true");
    expect(home).not.toContain("Message (T3 sealed)");
    expect(home).not.toMatch(/from ["']@\/app\/features/);

    const empty = readText("apps/desktop-ui/src/private-trust/chrome/EmptyThreadView.tsx");
    expect(empty).toContain("demoFace");
    expect(empty).toContain("empty-open-trust");
    expect(HUMAN_FIRST_HFR8_EMPTY_LEDE).toContain("Messages never invent contacts");
    expect(HUMAN_FIRST_HFR8_EMPTY_LEDE).toContain("Add someone in Trust first");
    expect(HUMAN_FIRST_HFR8_COMPOSER_PLACEHOLDER).toBe("Type a message…");

    const chip = readText("apps/desktop-ui/src/shell/TitleBarProfileChip.tsx");
    expect(chip).toContain("HUMAN_FIRST_HFR8_TITLEBAR_FALLBACK_NAME");
    expect(HUMAN_FIRST_HFR8_TITLEBAR_FALLBACK_NAME).toBe("You");

    const shell = readText("apps/desktop-ui/src/private-trust/chrome/MessengerShellLayout.tsx");
    expect(shell).toContain('data-obscur-visual="hfr8"');

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR8");
    expect(css).toContain('data-testid="hdc-t3-chrome"');
    expect(css).toContain('data-testid="matrix-face-chrome"');
    // Protocol chips stay available on stranger face (Nostr + Matrix product path).
    expect(css).not.toContain(
      '[data-demo-face="true"] [data-testid="pt-protocol-chips"]',
    );
  });

  it("checkpoint · verify wired · checklist", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-human-first-remaster-hfr8.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");
    expect(ck).toContain("MainShell");

    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr8\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr8.contract.test.ts",
    );
    expect(
      readText("docs/assets/demo/human-first-remaster-2026-12/presenter-checklist.md"),
    ).toContain("HFR8");
  });
});
