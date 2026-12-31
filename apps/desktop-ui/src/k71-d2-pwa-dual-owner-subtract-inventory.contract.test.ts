/**
 * K71 / #2147 — backend-done freeze + D2 subtract inventory.
 * Soft L3 invent not claimed · Tor Verified not claimed · live home Pass not claimed · MainShell not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K71_D2_KILL_CLASSES,
  K71_D2_NEXT_SUBTRACT_CLASS_ID,
  K71_D2_ORDERED_BATCHES,
} from "./k71-d2-kill-classes";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K71 D2 PWA dual-owner subtract inventory", () => {
  it("pins backend-done freeze · B2–B4 · PARKED exclusions · tip law", () => {
    const freeze = readFileSync(
      join(REPO_ROOT, "specs/backend/backend-done-freeze-design-2026-11.md"),
      "utf8",
    );
    expect(freeze).toContain("Backend-done freeze");
    expect(freeze).toContain("**B2**");
    expect(freeze).toContain("**B3**");
    expect(freeze).toContain("BACKEND-COMPLETE");
    expect(freeze).toContain("Tor Verified");
    expect(freeze).toContain("productionDhtPass");
    expect(freeze).toContain("charter surface closed");
    expect(freeze).toContain("L2 LabReadiness ≠ B3 Pass");
    expect(freeze).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(freeze).not.toMatch(/live home Pass\s*\*\*Pass\*\*/);
  });

  it("pins K71 inventory · kill classes · ordered batches · next W2", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k71-d2-pwa-dual-owner-subtract-inventory-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K71");
    expect(design).toContain("W2 dm-kernel writes");
    expect(design).toContain("#2148 / K72");
    expect(design).toContain("L-NO-MAINSHELL");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toContain("MessagingProvider dump");

    // After K72–K75 fences, tip advances to W5 (K76).
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
    expect(K71_D2_ORDERED_BATCHES[0]).toContain("W2");
    expect(K71_D2_ORDERED_BATCHES[1]).toContain("W3");
    expect(K71_D2_ORDERED_BATCHES[2]).toContain("W1");
    expect(K71_D2_ORDERED_BATCHES[3]).toContain("W4");
    expect(K71_D2_ORDERED_BATCHES[4]).toContain("W5");
    expect(K71_D2_KILL_CLASSES.map((row) => row.id)).toEqual([
      "W1",
      "W2",
      "W3",
      "W4",
      "W5",
    ]);

    for (const row of K71_D2_KILL_CLASSES) {
      expect(row.paths.length).toBeGreaterThan(0);
      for (const rel of row.paths) {
        expect(existsSync(join(REPO_ROOT, rel)), rel).toBe(true);
      }
    }
  });

  it("keeps remaster dual-owner fence (K31) intact", () => {
    const k31 = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/k31-remaster-dual-owner-fence.contract.test.ts"),
      "utf8",
    );
    expect(k31).toContain("MessagingProvider");
    expect(k31).toContain("dm-kernel");
    expect(k31).toContain("auth-kernel");
  });
});
