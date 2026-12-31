/**
 * KP2 / PHASE-KERNEL-PLANE — engine host façade SKIP Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · residual-zero not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  KP2_COALESCE_DUAL_CLEARED,
  KP2_ENGINE_HOST_FACADE_SKIPPED,
  KP2_MUTEX_FS_ENV_HOSTS_STAY_SHELL,
  KP2_NEXT_CUT_ID,
  KP2_PERF_DUAL_CLEARED,
  KP2_PRESSURE_DUAL_CLEARED,
} from "./kp2-engine-host-facade-skip";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("KP2 engine host façade skip", () => {
  it("pins skip design · three duals cleared · hosts shell · NEXT KP3 · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/kp2-engine-host-facade-skip-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("KP2");
    expect(design).toContain("SKIPPED");
    expect(design).toContain("engine_coalesce");
    expect(design).toContain("engine_pressure");
    expect(design).toContain("perf_plane");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/residual-zero\s*\*\*Pass\*\*/);

    const coalesce = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/invoke_coalesce.rs"),
      "utf8",
    );
    expect(coalesce).toContain("libobscur::engine_coalesce");
    expect(coalesce).toContain("K95");

    const pressure = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/invoke_pressure.rs"),
      "utf8",
    );
    expect(pressure).toContain("libobscur::engine_pressure");
    expect(pressure).toContain("K96");

    const perf = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/perf_plane.rs"),
      "utf8",
    );
    expect(perf).toContain("libobscur::perf_plane");
    expect(perf).toContain("K97");

    expect(KP2_ENGINE_HOST_FACADE_SKIPPED).toBe(true);
    expect(KP2_COALESCE_DUAL_CLEARED).toBe(true);
    expect(KP2_PRESSURE_DUAL_CLEARED).toBe(true);
    expect(KP2_PERF_DUAL_CLEARED).toBe(true);
    expect(KP2_MUTEX_FS_ENV_HOSTS_STAY_SHELL).toBe(true);
    expect(KP2_NEXT_CUT_ID).toBe("KP3");
  });
});
