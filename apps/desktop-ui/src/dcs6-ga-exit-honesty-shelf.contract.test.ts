import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DCS6_GA_EXIT_HONESTY_ROWS,
  DCS6_GA_EXIT_HONESTY_SHELF,
  DCS6_GA_EXIT_HONESTY_SHELF_ASK_ENV,
  DCS6_GA_EXIT_HONESTY_SHELF_CHECKLIST,
  DCS6_GA_EXIT_HONESTY_SHELF_GA_CLAIMABLE,
  DCS6_GA_EXIT_HONESTY_SHELF_GA_CLAIMABLE_INVENT,
  DCS6_GA_EXIT_HONESTY_SHELF_NAMED_ASK,
  DCS6_GA_EXIT_HONESTY_SHELF_OLM_CLAIMABLE_INVENT,
  DCS6_GA_EXIT_HONESTY_SHELF_OWNER,
  DCS6_GA_EXIT_HONESTY_SHELF_PARENTS,
  DCS6_GA_EXIT_HONESTY_SHELF_PASS_INVENT,
  DCS6_GA_EXIT_HONESTY_SHELF_PROOF_GATE,
  DCS6_GA_EXIT_HONESTY_SHELF_SFU_CLAIMABLE_INVENT,
  DCS6_GA_EXIT_HONESTY_SHELF_STAMP,
  evaluateDcs6GaExitHonestyShelf,
} from "./dcs6-ga-exit-honesty-shelf";
import { DEFAULT_COMPLETION_SEQUENCE_NEXT } from "./default-completion-sequence";
import { GA_CLAIMABLE } from "./ga-claimable";
import { GA10_COLD_RUN_CLAIMABLE, GA10_GA_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";
import { GA_DEFER_ACK_GA_CLAIMABLE } from "./ga-defer-ack";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("DCS6 · GA exit honesty shelf · named flip", () => {
  it("pins design · shelf rows · classifier Ready · NEXT HOLD", () => {
    const design = "specs/backend/dcs6-ga-exit-honesty-shelf-design-2026-12.md";
    const spec = "docs/frontend-spec-dcs6-ga-exit-honesty-shelf.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-14-dcs6-ga-exit-honesty-shelf.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("DCS6");
    expect(readText(spec)).toContain("verify:dcs6-ga-exit-honesty-shelf");
    expect(readText(DCS6_GA_EXIT_HONESTY_SHELF_CHECKLIST)).toContain("gaClaimable");
    expect(readText(DCS6_GA_EXIT_HONESTY_SHELF_CHECKLIST)).toContain("DCS0–DCS6");

    expect(DCS6_GA_EXIT_HONESTY_SHELF).toBe(true);
    expect(DCS6_GA_EXIT_HONESTY_SHELF_STAMP).toBe("dcs6");
    expect(DCS6_GA_EXIT_HONESTY_SHELF_PASS_INVENT).toBe(false);
    expect(DCS6_GA_EXIT_HONESTY_SHELF_GA_CLAIMABLE).toBe(GA_CLAIMABLE);
    expect(DCS6_GA_EXIT_HONESTY_SHELF_GA_CLAIMABLE_INVENT).toBe(false);
    expect(DCS6_GA_EXIT_HONESTY_SHELF_OLM_CLAIMABLE_INVENT).toBe(false);
    expect(DCS6_GA_EXIT_HONESTY_SHELF_SFU_CLAIMABLE_INVENT).toBe(false);
    expect(DCS6_GA_EXIT_HONESTY_SHELF_ASK_ENV).toBe(false);
    expect(DCS6_GA_EXIT_HONESTY_SHELF_NAMED_ASK).toContain("DCS6");
    expect(DCS6_GA_EXIT_HONESTY_SHELF_PROOF_GATE).toBe(
      "verify:dcs6-ga-exit-honesty-shelf",
    );
    expect(DCS6_GA_EXIT_HONESTY_SHELF_OWNER).toContain("dcs6-ga-exit-honesty-shelf");
    expect(DCS6_GA_EXIT_HONESTY_SHELF_PARENTS).toContain("ga-defer-ack");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    expect(GA10_GA_CLAIMABLE).toBe(false);
    expect(GA_DEFER_ACK_GA_CLAIMABLE).toBe(false);

    expect(DCS6_GA_EXIT_HONESTY_ROWS.some((r) => r.id === "gaClaimable")).toBe(true);
    expect(
      DCS6_GA_EXIT_HONESTY_ROWS.find((r) => r.id === "gaClaimable")?.status,
    ).toMatch(/true/);
    expect(DCS6_GA_EXIT_HONESTY_ROWS.some((r) => r.id === "DCS-LIVE")).toBe(true);
    expect(DCS6_GA_EXIT_HONESTY_ROWS.some((r) => r.id === "DCS0-DCS5")).toBe(true);

    const shelf = evaluateDcs6GaExitHonestyShelf();
    expect(shelf.dcs6).toBe(true);
    expect(shelf.shelfRefreshed).toBe(true);
    expect(shelf.gaDeferAckRetained).toBe(true);
    expect(shelf.ga10ColdRunClaimable).toBe(true);
    expect(shelf.gaClaimable).toBe(true);
    expect(shelf.classification).toBe("Ready");
    expect(shelf.blockReason).toBe("none");

    expect(DEFAULT_COMPLETION_SEQUENCE_NEXT).toBe("HOLD");
  });
});
