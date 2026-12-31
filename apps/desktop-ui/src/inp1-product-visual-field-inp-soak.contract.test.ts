import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { CWV_GOOD_INP_MS, CWV_GOOD_CLS } from "./field-cwv";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

type Inp1Evidence = Readonly<{
  tip?: string;
  status?: string;
  durationMs?: number;
  rounds?: number;
  latest?: Readonly<{ INP?: Readonly<{ value?: number; rating?: string }> | null }>;
  notes?: string;
}>;

describe("INP1 field INP soak · evidence lock", () => {
  it("design locks real interaction · Event Timing · no CrUX invent", () => {
    const design = readText(
      "specs/backend/inp1-product-visual-field-inp-soak-design-2026-11.md",
    );
    expect(design).toContain("Event Timing");
    expect(design).toContain("verify:inp1");
    expect(design).toContain("≠ invent");
    expect(design).toContain("CrUX");
    expect(CWV_GOOD_INP_MS).toBe(200);
    expect(CWV_GOOD_CLS).toBe(0.1);
  });

  it("soak script uses Playwright trusted input · not synthetic-only", () => {
    const script = readText("scripts/inp1-field-inp-soak.mjs");
    expect(script).toContain("pressSequentially");
    expect(script).toContain("__obscurFieldCwv");
    expect(script).toContain("inp1-field-inp-soak-latest.json");
    expect(script).not.toContain("dispatchEvent(new MouseEvent");
  });

  it("package verify:inp1 wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:inp1\"");
    expect(uiPkg).toContain("inp1-product-visual-field-inp-soak.contract.test.ts");
  });

  it("evidence stamp · INP observed or honest incomplete", () => {
    const evidencePath = join(REPO_ROOT, "docs/handoffs/inp1-field-inp-soak-latest.json");
    expect(existsSync(evidencePath), "inp1 evidence missing — run soak first").toBe(true);
    const evidence = JSON.parse(readFileSync(evidencePath, "utf8")) as Inp1Evidence;
    expect(evidence.tip).toBe("INP1");
    expect(["inp_soak_sample_pass", "inp_observed", "incomplete"]).toContain(evidence.status);
    expect((evidence.durationMs ?? 0) > 0).toBe(true);
    expect((evidence.rounds ?? 0) >= 1).toBe(true);
    expect(String(evidence.notes ?? "")).toContain("≠ invent");
    if (evidence.status === "inp_soak_sample_pass") {
      expect(evidence.latest?.INP?.rating).toBe("good");
      expect((evidence.latest?.INP?.value ?? 999) <= CWV_GOOD_INP_MS).toBe(true);
    }
    if (evidence.status === "inp_observed") {
      expect(evidence.latest?.INP).toBeTruthy();
    }
    if (evidence.status === "incomplete") {
      expect(evidence.latest?.INP ?? null).toBeNull();
    }
  });
});
