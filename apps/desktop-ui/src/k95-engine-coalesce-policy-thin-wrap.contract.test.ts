/**
 * K95 / #2753 — Engine coalesce policy thin-wrap Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K95_BUDGET_POLICY_KERNEL_OWNED,
  K95_CACHE_KEY_POLICY_KERNEL_OWNED,
  K95_ENGINE_COALESCE_PATH,
  K95_ENGINE_COALESCE_POLICY_THIN_WRAP_TIP,
  K95_FROM_K94_NEXT,
  K95_HOT_READ_POLICY_KERNEL_OWNED,
  K95_INVOKE_PRESSURE_STAYS_SHELL,
  K95_IPC_NOTE_MARKER,
  K95_MUTEX_CACHE_STAYS_SHELL,
  K95_NEXT_RESIDUAL_CUT_ID,
} from "./k95-engine-coalesce-policy-thin-wrap";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K95 engine coalesce policy thin-wrap", () => {
  it("pins design · kernel policy · shell host · NEXT K96 · Tor refuse", () => {
    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/k95-engine-coalesce-policy-thin-wrap-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("K95");
    expect(design).toContain("engine_coalesce");
    expect(design).toContain("is_hot_read");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const path = join(REPO_ROOT, K95_ENGINE_COALESCE_PATH);
    expect(existsSync(path)).toBe(true);
    const mod = readFileSync(path, "utf8");
    expect(mod).toContain("fn is_hot_read");
    expect(mod).toContain("fn cache_key");
    expect(mod).toContain("fn budget_is_exceeded");
    expect(mod).toContain("fn empty_hot_stub");

    const shell = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/invoke_coalesce.rs"),
      "utf8",
    );
    expect(shell).toContain("libobscur::engine_coalesce");
    expect(shell).toContain("is_hot_read_request");
    expect(shell).not.toContain("fn is_hot_read(");

    const ipc = readFileSync(join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs"), "utf8");
    expect(ipc).toContain(K95_IPC_NOTE_MARKER);
    expect(ipc).toContain("K95");

    expect(K95_ENGINE_COALESCE_POLICY_THIN_WRAP_TIP).toBe(true);
    expect(K95_HOT_READ_POLICY_KERNEL_OWNED).toBe(true);
    expect(K95_BUDGET_POLICY_KERNEL_OWNED).toBe(true);
    expect(K95_CACHE_KEY_POLICY_KERNEL_OWNED).toBe(true);
    expect(K95_MUTEX_CACHE_STAYS_SHELL).toBe(true);
    expect(K95_INVOKE_PRESSURE_STAYS_SHELL).toBe(true);
    expect(K95_FROM_K94_NEXT).toBe("K95");
    expect(K95_NEXT_RESIDUAL_CUT_ID).toBe("K96");
  });
});
