import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DEFAULT_COMPLETION_SEQUENCE,
  DEFAULT_COMPLETION_SEQUENCE_ASK_ENV,
  DEFAULT_COMPLETION_SEQUENCE_GA_CLAIMABLE_INVENT,
  DEFAULT_COMPLETION_SEQUENCE_LAW,
  DEFAULT_COMPLETION_SEQUENCE_LIVE_BLOCKS_QUEUE,
  DEFAULT_COMPLETION_SEQUENCE_LIVE_ROWS,
  DEFAULT_COMPLETION_SEQUENCE_NAMED_ASK,
  DEFAULT_COMPLETION_SEQUENCE_NEXT,
  DEFAULT_COMPLETION_SEQUENCE_PROOF_GATE,
  DEFAULT_COMPLETION_SEQUENCE_ROWS,
  DEFAULT_COMPLETION_SEQUENCE_STAMP,
} from "./default-completion-sequence";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("DCS0 · default completion sequence binding", () => {
  it("pins law · tip · invent false · next unpaid", () => {
    const law = "docs/program/default-completion-sequence-2026-12.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-14-default-completion-sequence.md";
    expect(existsSync(join(REPO_ROOT, law))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(law)).toContain("DCS0");
    expect(readText(law)).toContain("continue");
    expect(DEFAULT_COMPLETION_SEQUENCE).toBe(true);
    expect(DEFAULT_COMPLETION_SEQUENCE_STAMP).toBe("dcs0");
    expect(DEFAULT_COMPLETION_SEQUENCE_LAW).toBe(law);
    expect(DEFAULT_COMPLETION_SEQUENCE_NAMED_ASK).toContain("default sequence");
    expect(DEFAULT_COMPLETION_SEQUENCE_PROOF_GATE).toBe(
      "verify:default-completion-sequence",
    );
    expect(DEFAULT_COMPLETION_SEQUENCE_GA_CLAIMABLE_INVENT).toBe(false);
    expect(DEFAULT_COMPLETION_SEQUENCE_ASK_ENV).toBe(false);
    expect(DEFAULT_COMPLETION_SEQUENCE_LIVE_BLOCKS_QUEUE).toBe(false);
    expect(DEFAULT_COMPLETION_SEQUENCE_ROWS).toContain("DCS1");
    expect(DEFAULT_COMPLETION_SEQUENCE_ROWS).toContain("DCS6");
    expect(DEFAULT_COMPLETION_SEQUENCE_LIVE_ROWS).toContain("DCS-LIVE-GA4");
    expect(DEFAULT_COMPLETION_SEQUENCE_NEXT).toBe("HOLD");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:default-completion-sequence");
  });
});
