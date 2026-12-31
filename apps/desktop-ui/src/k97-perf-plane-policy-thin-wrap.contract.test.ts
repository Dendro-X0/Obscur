/**
 * K97 / #2755 — Perf-plane policy thin-wrap Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K97_ENV_ONCELOCK_STAYS_SHELL,
  K97_FROM_K96_NEXT,
  K97_IPC_NOTE_MARKER,
  K97_NEXT_RESIDUAL_CUT_ID,
  K97_PARSE_POLICY_KERNEL_OWNED,
  K97_PERF_PLANE_PATH,
  K97_PERF_PLANE_POLICY_THIN_WRAP_TIP,
  K97_STUBS_HYDRATE_KERNEL_OWNED,
  K97_STUBS_NETWORK_KERNEL_OWNED,
} from "./k97-perf-plane-policy-thin-wrap";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K97 perf-plane policy thin-wrap", () => {
  it("pins design · kernel policy · shell host · NEXT K98 · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k97-perf-plane-policy-thin-wrap-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K97");
    expect(design).toContain("perf_plane");
    expect(design).toContain("parse_perf_plane");
    expect(design).toContain("stubs_hydrate");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const path = join(REPO_ROOT, K97_PERF_PLANE_PATH);
    expect(existsSync(path)).toBe(true);
    const mod = readFileSync(path, "utf8");
    expect(mod).toContain("enum PerfPlane");
    expect(mod).toContain("fn parse_perf_plane");
    expect(mod).toContain("fn stubs_hydrate");
    expect(mod).toContain("fn stubs_network");

    const shell = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/perf_plane.rs"),
      "utf8",
    );
    expect(shell).toContain("libobscur::perf_plane");
    expect(shell).toContain("parse_perf_plane");
    expect(shell).not.toContain("enum PerfPlane");

    const ipc = readFileSync(join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs"), "utf8");
    expect(ipc).toContain(K97_IPC_NOTE_MARKER);
    expect(ipc).toContain("K97");

    expect(K97_PERF_PLANE_POLICY_THIN_WRAP_TIP).toBe(true);
    expect(K97_PARSE_POLICY_KERNEL_OWNED).toBe(true);
    expect(K97_STUBS_HYDRATE_KERNEL_OWNED).toBe(true);
    expect(K97_STUBS_NETWORK_KERNEL_OWNED).toBe(true);
    expect(K97_ENV_ONCELOCK_STAYS_SHELL).toBe(true);
    expect(K97_FROM_K96_NEXT).toBe("K97");
    expect(K97_NEXT_RESIDUAL_CUT_ID).toBe("K98");
  });
});
