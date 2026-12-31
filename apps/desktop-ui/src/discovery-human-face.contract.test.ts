import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("discovery human face · de-bot NTP", () => {
  it("locks tip · Exact Match cue · north-star migrate", () => {
    const tip = "docs/program/discovery-human-face-2026-12.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(existsSync(join(
      REPO_ROOT,
      "docs/assets/ui-cues/discovery-exact-2026-12/old-exact-match-face.png",
    ))).toBe(true);
    expect(readText(tip)).toContain("Exact Match");
    expect(readText(tip)).toContain("999px pill");
    expect(readText(tip)).toContain("gradient CTA");
    expect(readText(tip)).not.toMatch(/from ["']@\/app\/features/);
  });

  it("records de-bot intent · Exact Match cue retained for result migrate", () => {
    const migrate = readText("docs/program/discovery-exact-match-result-migrate-2026-12.md");
    const waveSpec = readText("docs/frontend-spec-discovery-search-engine-wave1.md");
    expect(migrate).toContain("result card only");
    expect(waveSpec).toContain("Exact Match cue card migrate");
  });
});
