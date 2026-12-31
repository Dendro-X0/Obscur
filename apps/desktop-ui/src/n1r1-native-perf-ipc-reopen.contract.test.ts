import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  BUDGET_ENGINE_INVOKE_PER_MIN,
  BUDGET_ENG_METHOD_PER_MIN,
  BUDGET_TOR_STATUS_CACHE_TTL_MS,
  N1R1_STAMP,
  N1_IPC_BUDGET_ROWS,
} from "./n1-ipc-budgets";
import { TOR_STATUS_CACHE_TTL_MS } from "./tor/tauri-tor-status";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("N1R1 native-perf IPC reopen · remaster tor cache", () => {
  it("design locks E18/Slice 3i · no invent Pass · no MainShell", () => {
    const design = readText(
      "specs/backend/n1r1-native-perf-ipc-reopen-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-n1r1-native-perf-ipc-reopen.md");
    expect(design).toContain("get_tor_status");
    expect(design).toContain("15_000");
    expect(design).toContain("verify:n1-ipc");
    expect(design).toContain("≠ invent");
    expect(design).toContain("E18");
    expect(spec).toContain("probeTorStatusViaTauri");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("IPC budget registry matches standards §4.2 · Slice 3i TTL", () => {
    expect(N1R1_STAMP).toBe("n1r1");
    expect(BUDGET_ENGINE_INVOKE_PER_MIN).toBe(30);
    expect(BUDGET_ENG_METHOD_PER_MIN).toBe(10);
    expect(BUDGET_TOR_STATUS_CACHE_TTL_MS).toBe(15_000);
    expect(TOR_STATUS_CACHE_TTL_MS).toBe(15_000);
    expect(N1_IPC_BUDGET_ROWS.some((row) => row.id === "torStatusCacheTtlMs")).toBe(true);
  });

  it("tauri-tor-status wires cache + clear helper · N1R1 stamp comment", () => {
    const src = readText("apps/desktop-ui/src/tor/tauri-tor-status.ts");
    expect(src).toContain("TOR_STATUS_CACHE_TTL_MS");
    expect(src).toContain("clearTorStatusProbeCacheForTests");
    expect(src).toContain("forceFresh");
    expect(src).toContain("N1R1");
    expect(src).toContain("BUDGET_TOR_STATUS_CACHE_TTL_MS");
    expect(src).not.toContain("@/app/features");
  });

  it("postmessage design notes remaster N1 IPC REOPENED", () => {
    const design = readText(
      "specs/backend/desktop-shell-lag-postmessage-design-2026-10.md",
    );
    expect(design).toMatch(/REOPENED|N1R1/);
  });
});
