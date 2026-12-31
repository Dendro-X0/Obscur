/**
 * K91 / #2749 — Post-BACKEND-COMPLETE Rust residual honesty Landed.
 * Tor Verified not claimed · residual-zero not claimed.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K91_BACKEND_COMPLETE_CLAIMABLE,
  K91_NEXT_RESIDUAL_CUT_ID,
  K91_PARKED_OUT_OF_BAND,
  K91_POST_BACKEND_COMPLETE_RUST_RESIDUAL_HONESTY_TIP,
  K91_REMASTER_FEATURES_IMPORT_COUNT,
  K91_RESIDUAL_INVENTORY,
  K91_RUST_KERNEL_BAND_CLOSED_PRACTICAL,
} from "./k91-post-backend-complete-rust-residual-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const DESIGN_PATH =
  "specs/backend/k91-post-backend-complete-rust-residual-honesty-design-2026-11.md";

/** Import shapes only — comments mentioning @/app/features are allowed. */
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

const collectProductTsFiles = (dir: string, out: string[] = []): string[] => {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.endsWith(".contract.test.ts")) {
      continue;
    }
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      collectProductTsFiles(full, out);
      continue;
    }
    if (/\.(ts|tsx)$/.test(name) && !name.endsWith(".test.ts") && !name.endsWith(".test.tsx")) {
      out.push(full);
    }
  }
  return out;
};

describe("K91 post-BACKEND-COMPLETE Rust residual honesty", () => {
  it(
    "pins design · residuals · backend complete retained · NEXT K92 · Tor refuse",
    () => {
      const design = readFileSync(join(REPO_ROOT, DESIGN_PATH), "utf8");
      expect(design).toContain("K91");
      expect(design).toContain("BACKEND-COMPLETE");
      expect(design).toContain("R1");
      expect(design).toContain("K92");
      expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
      expect(design).not.toMatch(/residual-zero\s*\*\*true\*\*/);

      expect(K91_POST_BACKEND_COMPLETE_RUST_RESIDUAL_HONESTY_TIP).toBe(true);
      expect(K91_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
      expect(K91_RUST_KERNEL_BAND_CLOSED_PRACTICAL).toBe(true);
      expect(K91_REMASTER_FEATURES_IMPORT_COUNT).toBe(0);
      expect(K91_NEXT_RESIDUAL_CUT_ID).toBe("K92");
      expect(K91_RESIDUAL_INVENTORY.map((r) => r.id)).toEqual([
        "R1",
        "R2",
        "R3",
        "R4",
        "R5",
      ]);
      expect(K91_PARKED_OUT_OF_BAND).toContain("Tor Verified");

      const hits: string[] = [];
      for (const file of collectProductTsFiles(HERE)) {
        const text = readFileSync(file, "utf8");
        if (FORBIDDEN_FEATURES_IMPORT.test(text)) {
          hits.push(relative(REPO_ROOT, file));
        }
      }
      expect(hits, hits.join("\n")).toEqual([]);
      expect(hits.length).toBe(K91_REMASTER_FEATURES_IMPORT_COUNT);
    },
    30_000,
  );
});
