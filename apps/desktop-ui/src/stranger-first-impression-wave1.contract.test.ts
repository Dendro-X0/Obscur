import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE1,
  STRANGER_FIRST_IMPRESSION_WAVE1_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE1_INVENT_AESTHETIC,
  STRANGER_FIRST_IMPRESSION_WAVE1_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE1_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE1_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE1_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE1_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE1_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE1_SURFACES,
} from "./stranger-first-impression-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("stranger first impression Wave 1 · demote bot/lab soak", () => {
  it("pins law · honesty", () => {
    const law = "docs/program/stranger-first-impression-law-2026-12.md";
    expect(existsSync(join(REPO_ROOT, law))).toBe(true);
    expect(readText(law)).toContain("L-STRANGER-FIRST");
    expect(readText(law)).toContain("L-NO-BOT-LAB-LEAK");
    expect(readText(law)).toContain("L-ESSENTIAL-FROM-SCREENSHOTS");
    expect(STRANGER_FIRST_IMPRESSION_WAVE1).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE1_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE1_INVENT_AESTHETIC).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE1_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE1_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE1_NAMED_ASK).toBe("stranger first impression Wave 1");
    expect(STRANGER_FIRST_IMPRESSION_WAVE1_PROOF_GATE).toBe("verify:stranger-first-impression-wave1");
    expect(STRANGER_FIRST_IMPRESSION_WAVE1_OWNER).toContain("GroupsDoor");
    expect(STRANGER_FIRST_IMPRESSION_WAVE1_STAMP).toBe("sfi1");
    expect([...STRANGER_FIRST_IMPRESSION_WAVE1_SURFACES]).toEqual([
      "groups-door--sfi1",
      "stranger-lab-soak-demoted",
    ]);
  });

  it("demotes Groups lab soak on stranger face", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-door--sfi1");
    expect(door).toContain("strangerFace");
    expect(door).toContain("data-stranger-first");
    expect(door).toContain("data-stranger-demoted");
    expect(door).toContain('data-stranger-lab-soak={strangerFace ? "demoted"');
    expect(door).toContain('strangerFace ? "sr-only"');
    expect(door).toContain("!strangerFace && groupSearchPorts");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave1");
  });
});
