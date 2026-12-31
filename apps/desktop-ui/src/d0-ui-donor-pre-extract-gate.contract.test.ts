/**
 * D0 / PHASE-UI-DONOR — pre-extract gate Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · MainShell dump not claimed · U1 not started.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  D0_BACKEND_COMPLETE_CLAIMABLE,
  D0_DONOR_LEAF_CANDIDATES,
  D0_DUAL_OWNER_REFUSE,
  D0_IPC_SCHEMA_VERSION,
  D0_NEXT_CUT_ID,
  D0_REMASTER_FEATURES_IMPORT_COUNT,
  D0_REMASTER_PORT_PATHS,
  D0_REMASTER_PORT_PLANE_IDS,
  D0_RUST_KERNEL_BAND_CLOSED_PRACTICAL,
  D0_U1_EXTRACT_NOT_STARTED,
  D0_UI_DONOR_PRE_EXTRACT_GATE_TIP,
} from "./d0-ui-donor-pre-extract-gate";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("D0 UI donor pre-extract gate", () => {
  it("pins design · kernel · ports · donor leaves · refuse · NEXT U1 · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/d0-ui-donor-pre-extract-gate-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("D0");
    expect(design).toContain("pre-extract");
    expect(design).toContain("BACKEND-COMPLETE");
    expect(design).toContain("Donor leaf");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/MainShell dump\s*\*\*Pass\*\*/);

    const charter = readFileSync(
      join(REPO_ROOT, "specs/backend/phase-ui-donor-charter-2026-11.md"),
      "utf8",
    );
    expect(charter).toContain("PHASE-UI-DONOR");
    expect(charter).toContain("D0");
    expect(charter).toContain("U1");
    expect(charter).toContain("L-NO-MAINSHELL");
    expect(charter).toContain("L-DONOR-VISUAL");

    expect(D0_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(D0_RUST_KERNEL_BAND_CLOSED_PRACTICAL).toBe(true);
    expect(D0_IPC_SCHEMA_VERSION).toBe(1);
    expect(D0_REMASTER_FEATURES_IMPORT_COUNT).toBe(0);

    expect(D0_REMASTER_PORT_PLANE_IDS).toContain("auth");
    expect(D0_REMASTER_PORT_PLANE_IDS).toContain("dm");
    expect(D0_REMASTER_PORT_PLANE_IDS).toContain("profiles");
    expect(D0_REMASTER_PORT_PLANE_IDS).toContain("hostEngine");
    expect(D0_REMASTER_PORT_PATHS.length).toBeGreaterThanOrEqual(10);
    for (const rel of D0_REMASTER_PORT_PATHS) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
    }

    expect(D0_DONOR_LEAF_CANDIDATES.length).toBeGreaterThanOrEqual(5);
    for (const rel of D0_DONOR_LEAF_CANDIDATES) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
    }
    expect(D0_DONOR_LEAF_CANDIDATES.some((p) => p.includes("composer"))).toBe(true);
    expect(D0_DONOR_LEAF_CANDIDATES.some((p) => p.includes("sidebar-list-chrome-mobile"))).toBe(
      true,
    );

    expect(D0_DUAL_OWNER_REFUSE).toContain("MessagingProvider");
    expect(D0_DUAL_OWNER_REFUSE).toContain("@/app/features");
    expect(D0_DUAL_OWNER_REFUSE.some((p) => p.includes("main-shell.tsx"))).toBe(true);
    expect(D0_DUAL_OWNER_REFUSE.some((p) => p.includes("use-dm-sync"))).toBe(true);
    for (const entry of D0_DUAL_OWNER_REFUSE) {
      if (entry.includes("/") && (entry.endsWith(".ts") || entry.endsWith(".tsx"))) {
        expect(existsSync(join(REPO_ROOT, entry))).toBe(true);
      }
    }

    expect(D0_UI_DONOR_PRE_EXTRACT_GATE_TIP).toBe(true);
    expect(D0_U1_EXTRACT_NOT_STARTED).toBe(true);
    expect(D0_NEXT_CUT_ID).toBe("U1");
  });
});
