import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  BUDGET_POSTMESSAGE_SUSTAINED,
  N1_IPC_BUDGET_ROWS,
} from "./n1-ipc-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

type N1PmEvidence = Readonly<{
  tip?: string;
  status?: string;
  budgetsMet?: boolean;
  durationMs?: number;
  counts?: Readonly<{ total?: number; sustainedAfter60s?: number }>;
  notes?: string;
  cdpTaxHonesty?: string;
}>;

describe("N1PM PostMessage L2 CDP sample · evidence lock", () => {
  it("design locks 0x80070718 · CDP · no invent Pass", () => {
    const design = readText(
      "specs/backend/n1pm-postmessage-cdp-sample-design-2026-11.md",
    );
    expect(design).toContain("0x80070718");
    expect(design).toContain("CDP");
    expect(design).toContain("verify:n1-pm");
    expect(design).toContain("≠ invent");
    expect(design).toContain("CDP tax");
  });

  it("soak script + PostMessage budget registry", () => {
    const script = readText("scripts/n1pm-postmessage-cdp-sample.mjs");
    expect(script).toContain("OBSCUR_N1PM_IDLE_MS");
    expect(script).toContain("0x80070718");
    expect(script).toContain("n1pm-postmessage-cdp-sample-latest.json");
    expect(BUDGET_POSTMESSAGE_SUSTAINED).toBe(0);
    expect(N1_IPC_BUDGET_ROWS.some((row) => row.id === "postMessageSustained")).toBe(true);
  });

  it("package verify:n1-pm wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:n1-pm\"");
    expect(uiPkg).toContain("n1pm-postmessage-cdp-sample.contract.test.ts");
  });

  it("evidence stamp accepts CDP sample Pass · refuses invent language", () => {
    const evidencePath = join(
      REPO_ROOT,
      "docs/handoffs/n1pm-postmessage-cdp-sample-latest.json",
    );
    expect(existsSync(evidencePath), "n1pm evidence missing — run CDP sample first").toBe(true);
    const evidence = JSON.parse(readFileSync(evidencePath, "utf8")) as N1PmEvidence;
    expect(evidence.tip).toBe("N1PM");
    expect(["postmessage_cdp_sample_pass", "bounded_cdp_sample"]).toContain(evidence.status);
    expect(evidence.budgetsMet).toBe(true);
    expect(evidence.counts?.total).toBe(0);
    expect(evidence.counts?.sustainedAfter60s).toBe(0);
    expect((evidence.durationMs ?? 0) > 0).toBe(true);
    expect(String(evidence.notes ?? "")).toContain("≠ invent");
    expect(String(evidence.cdpTaxHonesty ?? "")).toMatch(/CDP/i);
  });
});
