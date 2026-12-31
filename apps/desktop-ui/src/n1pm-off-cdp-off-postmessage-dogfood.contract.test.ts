import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { BUDGET_POSTMESSAGE_SUSTAINED } from "./n1-ipc-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

type Evidence = Readonly<{
  tip?: string;
  status?: string;
  budgetsMet?: boolean;
  durationMs?: number;
  meetsFullBar?: boolean;
  cdpReachable?: boolean;
  counts?: Readonly<{ deltaPostMessage?: number }>;
  notes?: string;
  obscurCdpMain?: string;
}>;

describe("N1PM-OFF CDP-off PostMessage dogfood · evidence lock", () => {
  it("design locks CDP-off · 20m · 0x80070718 · no invent Pass", () => {
    const design = readText(
      "specs/backend/n1pm-off-cdp-off-postmessage-dogfood-design-2026-11.md",
    );
    expect(design).toContain("OBSCUR_CDP_MAIN=0");
    expect(design).toContain("1200000");
    expect(design).toContain("0x80070718");
    expect(design).toContain("verify:n1-pm-off");
    expect(design).toContain("≠ invent");
    expect(BUDGET_POSTMESSAGE_SUSTAINED).toBe(0);
  });

  it("soak script proves CDP unreachable · counts stderr delta", () => {
    const script = readText("scripts/n1pm-off-cdp-off-postmessage-dogfood.mjs");
    expect(script).toContain("OBSCUR_N1PM_OFF_IDLE_MS");
    expect(script).toContain("cdp_still_reachable");
    expect(script).toContain("0x80070718");
    expect(script).toContain("n1pm-off-cdp-off-postmessage-dogfood-latest.json");
  });

  it("package verify:n1-pm-off wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:n1-pm-off\"");
    expect(uiPkg).toContain("n1pm-off-cdp-off-postmessage-dogfood.contract.test.ts");
  });

  it("evidence stamp · CDP-off dogfood Pass", () => {
    const evidencePath = join(
      REPO_ROOT,
      "docs/handoffs/n1pm-off-cdp-off-postmessage-dogfood-latest.json",
    );
    expect(existsSync(evidencePath), "n1pm-off evidence missing — run dogfood first").toBe(true);
    const evidence = JSON.parse(readFileSync(evidencePath, "utf8")) as Evidence;
    expect(evidence.tip).toBe("N1PM-OFF");
    expect(evidence.status).toBe("cdp_off_postmessage_dogfood_pass");
    expect(evidence.budgetsMet).toBe(true);
    expect(evidence.cdpReachable).toBe(false);
    expect(evidence.obscurCdpMain).toBe("0");
    expect(evidence.meetsFullBar).toBe(true);
    expect((evidence.durationMs ?? 0) >= 1_200_000).toBe(true);
    expect(evidence.counts?.deltaPostMessage).toBe(0);
    expect(String(evidence.notes ?? "")).toContain("≠ invent");
  });
});
