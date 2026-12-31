import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE15_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE15_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE15_GA_CLAIMABLE_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE15_GALLERY_EMPTY_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE15_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE15_MATRIX,
  STRANGER_FIRST_IMPRESSION_WAVE15_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE15_OLM_CLAIMABLE_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE15_OLM_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE15_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE15_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE15_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE15_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE15_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE15_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE15_SURFACES,
  demoteMatrixInventLaundry,
} from "./stranger-first-impression-wave15-matrix";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI15 · stranger Matrix Settings residual · Olm invent laundry demoted", () => {
  it("pins design · invent false · demote helper", () => {
    const design = "specs/backend/stranger-first-impression-wave15-matrix-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave15-matrix.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave15-matrix.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI15");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave15");
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_MATRIX).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_OLM_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_OLM_CLAIMABLE_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_GA_CLAIMABLE_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_NAMED_ASK).toBe(
      "stranger first impression Wave 15 Matrix",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave15",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_OWNER).toContain("MatrixSessionDoor");
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_STAMP).toBe("sfi15");
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_SURFACES).toContain("matrix-session-door--sfi15");
    expect(STRANGER_FIRST_IMPRESSION_WAVE15_GALLERY_EMPTY_PRODUCT).not.toMatch(/Soft L3/i);
    expect(
      demoteMatrixInventLaundry(
        "Synced 1 room(s) · Matrix promote cleartext Pass · ≠ Olm Pass",
        true,
      ),
    ).toBe("Synced 1 room(s)");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE15_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires MatrixSessionDoor · Settings · Storage emptyHint · CSS · package", () => {
    const matrix = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(matrix).toContain("matrix-session-door--sfi15");
    expect(matrix).toContain("STRANGER_FIRST_IMPRESSION_WAVE15_STAMP");
    expect(matrix).toContain("demoteMatrixInventLaundry");
    expect(matrix).toContain("setStatusRaw");
    expect(matrix).toContain("demoFace?");

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-door--sfi15");
    expect(door).toContain("demoFace={props.demoFace === true}");

    const storage = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(storage).toContain("STRANGER_FIRST_IMPRESSION_WAVE15_GALLERY_EMPTY_PRODUCT");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("matrix-session-door--sfi15");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave15");
  });
});
