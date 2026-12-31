/**
 * K96 / #2754 — Engine pressure policy thin-wrap Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K96_ENGINE_PRESSURE_PATH,
  K96_ENGINE_PRESSURE_POLICY_THIN_WRAP_TIP,
  K96_FLUSH_POLICY_KERNEL_OWNED,
  K96_FROM_K95_NEXT,
  K96_FS_JOURNAL_STAYS_SHELL,
  K96_IPC_NOTE_MARKER,
  K96_NEXT_RESIDUAL_CUT_ID,
  K96_RANK_TOP_POLICY_KERNEL_OWNED,
  K96_REPORT_POLICY_KERNEL_OWNED,
  K96_WRAP_HANDLER_STAYS_SHELL,
} from "./k96-engine-pressure-policy-thin-wrap";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K96 engine pressure policy thin-wrap", () => {
  it("pins design · kernel policy · shell host · NEXT K97 · Tor refuse", () => {
    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/k96-engine-pressure-policy-thin-wrap-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("K96");
    expect(design).toContain("engine_pressure");
    expect(design).toContain("should_flush_journal");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const path = join(REPO_ROOT, K96_ENGINE_PRESSURE_PATH);
    expect(existsSync(path)).toBe(true);
    const mod = readFileSync(path, "utf8");
    expect(mod).toContain("fn should_flush_journal");
    expect(mod).toContain("fn should_report");
    expect(mod).toContain("fn rank_top_counts");
    expect(mod).toContain("JOURNAL_CAPACITY");

    const shell = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/invoke_pressure.rs"),
      "utf8",
    );
    expect(shell).toContain("libobscur::engine_pressure");
    expect(shell).toContain("should_flush_journal");
    expect(shell).not.toContain("const JOURNAL_CAPACITY");

    const ipc = readFileSync(join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs"), "utf8");
    expect(ipc).toContain(K96_IPC_NOTE_MARKER);
    expect(ipc).toContain("K96");

    expect(K96_ENGINE_PRESSURE_POLICY_THIN_WRAP_TIP).toBe(true);
    expect(K96_FLUSH_POLICY_KERNEL_OWNED).toBe(true);
    expect(K96_REPORT_POLICY_KERNEL_OWNED).toBe(true);
    expect(K96_RANK_TOP_POLICY_KERNEL_OWNED).toBe(true);
    expect(K96_FS_JOURNAL_STAYS_SHELL).toBe(true);
    expect(K96_WRAP_HANDLER_STAYS_SHELL).toBe(true);
    expect(K96_FROM_K95_NEXT).toBe("K96");
    expect(K96_NEXT_RESIDUAL_CUT_ID).toBe("K97");
  });
});
