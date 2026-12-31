/**
 * K94 / #2752 — Engine surface thin-wrap Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K94_CHROME_HYDRATE_KERNEL_OWNED,
  K94_COALESCE_STAYS_SHELL,
  K94_DB_STATE_STAYS_SHELL,
  K94_ENGINE_SURFACE_PATH,
  K94_ENGINE_SURFACE_THIN_WRAP_TIP,
  K94_FROM_K93_NEXT,
  K94_IPC_NOTE_MARKER,
  K94_LEASE_GATE_REFUSAL_KERNEL_OWNED,
  K94_NEXT_RESIDUAL_CUT_ID,
} from "./k94-engine-surface-thin-wrap";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K94 engine surface thin-wrap", () => {
  it("pins design · kernel surface · shell coalesce · NEXT K95 · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k94-engine-surface-thin-wrap-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K94");
    expect(design).toContain("engine_surface");
    expect(design).toContain("lease_gate_refusal");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const surfacePath = join(REPO_ROOT, K94_ENGINE_SURFACE_PATH);
    expect(existsSync(surfacePath)).toBe(true);
    const surface = readFileSync(surfacePath, "utf8");
    expect(surface).toContain("fn chrome_hydrate_stub");
    expect(surface).toContain("fn lease_gate_refusal");
    expect(surface).toContain("CHROME_HYDRATE_ENGINES");

    const shell = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/commands/engine.rs"),
      "utf8",
    );
    expect(shell).toContain("libobscur::engine_surface");
    expect(shell).toContain("chrome_hydrate_stub");
    expect(shell).not.toContain("fn chrome_hydrate_stub(");

    const ipc = readFileSync(join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs"), "utf8");
    expect(ipc).toContain(K94_IPC_NOTE_MARKER);
    expect(ipc).toContain("K94");

    expect(K94_ENGINE_SURFACE_THIN_WRAP_TIP).toBe(true);
    expect(K94_CHROME_HYDRATE_KERNEL_OWNED).toBe(true);
    expect(K94_LEASE_GATE_REFUSAL_KERNEL_OWNED).toBe(true);
    expect(K94_COALESCE_STAYS_SHELL).toBe(true);
    expect(K94_DB_STATE_STAYS_SHELL).toBe(true);
    expect(K94_FROM_K93_NEXT).toBe("K94");
    expect(K94_NEXT_RESIDUAL_CUT_ID).toBe("K95");
  });
});
