/**
 * K77 / #2153 — B2 remaster-only stranger face close.
 * Soft L3 invent not claimed · Tor Verified not claimed · live home Pass not claimed · backend complete not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K71_D2_B2_CLOSE_STATUS,
  K71_D2_NEXT_SUBTRACT_CLASS_ID,
} from "./k71-d2-kill-classes";
import {
  K77_FREEZE_B2_CLOSED,
  K77_NEXT_FREEZE_ROW_ID,
  K77_REMASTER_ONLY_STRANGER_FACE,
  K77_REMASTER_STRANGER_FACE_PATHS,
  K77_W_FENCE_STATUSES,
} from "./k77-b2-remaster-only-face";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K77 B2 remaster-only stranger face close", () => {
  it("pins design · remaster-only declaration · B2 Landed · K71 next U-BAND", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k77-b2-remaster-only-stranger-face-close-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K77");
    expect(design).toContain("remaster-only");
    expect(design).toContain("B2");
    expect(design).toContain("#2154");
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live home Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toContain("**B1**");
    expect(freeze).toContain("**B2**");
    expect(freeze).toMatch(/\|\s*\*\*B2\*\*.*\*\*Landed\*\*/);
    expect(freeze).toContain("BACKEND-COMPLETE");
    expect(freeze).toMatch(/\|\s*\*\*B3\*\*.*\*\*Landed\*\*/);

    expect(K77_REMASTER_ONLY_STRANGER_FACE).toBe(true);
    expect(K77_FREEZE_B2_CLOSED).toBe(true);
    expect(K77_NEXT_FREEZE_ROW_ID).toBe("B3");
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K71_D2_B2_CLOSE_STATUS).toBe("k77-remaster-only-stranger-face-landed");
  });

  it("pins remaster face paths and W1–W5 fence statuses", () => {
    for (const rel of K77_REMASTER_STRANGER_FACE_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
    }
    expect(K77_W_FENCE_STATUSES.W1).toContain("k74");
    expect(K77_W_FENCE_STATUSES.W2).toContain("k72");
    expect(K77_W_FENCE_STATUSES.W3).toContain("k73");
    expect(K77_W_FENCE_STATUSES.W4).toContain("k75");
    expect(K77_W_FENCE_STATUSES.W5).toContain("k76");
  });
});
