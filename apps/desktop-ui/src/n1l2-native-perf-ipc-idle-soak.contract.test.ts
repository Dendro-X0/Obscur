import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  BUDGET_ENGINE_INVOKE_PER_MIN,
  BUDGET_GET_TOR_STATUS_PER_MIN,
  BUDGET_INVOKE_TOTAL_PER_MIN,
  BUDGET_N1L2_FULL_IDLE_MS,
  BUDGET_TOR_STATUS_CACHE_TTL_MS,
  N1_IPC_BUDGET_ROWS,
} from "./n1-ipc-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

type N1L2Evidence = Readonly<{
  tip?: string;
  status?: string;
  budgetsMet?: boolean;
  meetsFullBar?: boolean;
  durationMs?: number;
  delta?: Readonly<{
    totalPerMin?: number;
    getTorStatusPerMin?: number;
  }>;
  notes?: string;
}>;

describe("N1L2 idle IPC soak · journal evidence lock", () => {
  it("design locks §4.2 rates · 20m bar · no invent Pass", () => {
    const design = readText(
      "specs/backend/n1l2-native-perf-ipc-idle-soak-design-2026-11.md",
    );
    expect(design).toContain("invoke-journal");
    expect(design).toContain("1200000");
    expect(design).toContain("get_tor_status");
    expect(design).toContain("≠ invent");
    expect(design).toContain("verify:n1-l2");
    expect(design).not.toMatch(/invent N1 Pass from empty/);
  });

  it("soak script + budget registry match design", () => {
    const script = readText("scripts/n1l2-idle-ipc-soak.mjs");
    expect(script).toContain("OBSCUR_N1L2_IDLE_MS");
    expect(script).toContain("get_tor_status");
    expect(script).toContain("n1l2-idle-ipc-soak-latest.json");
    expect(BUDGET_N1L2_FULL_IDLE_MS).toBe(1_200_000);
    expect(BUDGET_GET_TOR_STATUS_PER_MIN).toBe(4);
    expect(BUDGET_INVOKE_TOTAL_PER_MIN).toBe(BUDGET_ENGINE_INVOKE_PER_MIN);
    expect(BUDGET_TOR_STATUS_CACHE_TTL_MS).toBe(15_000);
    expect(N1_IPC_BUDGET_ROWS.some((row) => row.id === "getTorStatusPerMin")).toBe(true);
    expect(N1_IPC_BUDGET_ROWS.some((row) => row.id === "n1l2FullIdleMs")).toBe(true);
  });

  it("package verify:n1-l2 wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:n1-l2\"");
    expect(uiPkg).toContain("n1l2-native-perf-ipc-idle-soak.contract.test.ts");
  });

  it("evidence stamp accepts sample Pass · refuses invent language", () => {
    const evidencePath = join(REPO_ROOT, "docs/handoffs/n1l2-idle-ipc-soak-latest.json");
    expect(existsSync(evidencePath), "n1l2-idle-ipc-soak-latest.json missing — run soak first").toBe(true);
    const evidence = JSON.parse(readFileSync(evidencePath, "utf8")) as N1L2Evidence;
    expect(evidence.tip).toBe("N1L2");
    expect(["l2_idle_sample_pass", "bounded_idle_sample"]).toContain(evidence.status);
    expect(evidence.budgetsMet).toBe(true);
    expect(typeof evidence.durationMs).toBe("number");
    expect((evidence.durationMs ?? 0) > 0).toBe(true);
    expect(evidence.delta?.totalPerMin ?? 99).toBeLessThanOrEqual(BUDGET_INVOKE_TOTAL_PER_MIN);
    expect(evidence.delta?.getTorStatusPerMin ?? 99).toBeLessThanOrEqual(BUDGET_GET_TOR_STATUS_PER_MIN);
    expect(String(evidence.notes ?? "")).toContain("≠ invent");
    expect(String(evidence.notes ?? "").toLowerCase()).not.toMatch(/n1 pass\b(?!.*≠)/);
  });
});
