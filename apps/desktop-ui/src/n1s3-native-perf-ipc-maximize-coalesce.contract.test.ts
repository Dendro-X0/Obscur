import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  BUDGET_WINDOW_MAXIMIZE_IN_FLIGHT,
  N1_IPC_BUDGET_ROWS,
} from "./n1-ipc-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("N1S3 maximize IPC coalesce · contract", () => {
  it("design locks maximize in-flight · no invent Pass", () => {
    const design = readText(
      "specs/backend/n1s3-native-perf-ipc-maximize-coalesce-design-2026-11.md",
    );
    const spec = readText(
      "docs/frontend-spec-n1s3-native-perf-ipc-maximize-coalesce.md",
    );
    expect(design).toContain("windowMaximize");
    expect(design).toContain("windowUnmaximize");
    expect(design).toContain("verify:n1-s3");
    expect(design).toContain("≠ invent");
    expect(spec).toContain("BUDGET_WINDOW_MAXIMIZE_IN_FLIGHT");
  });

  it("budget + helpers wire N1S3 maximize coalesce", () => {
    expect(BUDGET_WINDOW_MAXIMIZE_IN_FLIGHT).toBe(1);
    expect(N1_IPC_BUDGET_ROWS.some((row) => row.id === "windowMaximizeInFlight")).toBe(true);
    const helpers = readText("apps/desktop-ui/src/shell/window-tauri.ts");
    expect(helpers).toContain("maximizeActionInFlight");
    expect(helpers).toContain("noteMaximizeProbeAfterAction");
    expect(helpers).toContain("N1S3");
    expect(helpers).toContain("clearWindowTauriCoalesceForTests");
  });

  it("WindowControls notes N1S3 · TitleBar still forceFresh", () => {
    const controls = readText("apps/desktop-ui/src/shell/WindowControls.tsx");
    const title = readText("apps/desktop-ui/src/shell/TitleBar.tsx");
    expect(controls).toContain("N1S3");
    expect(title).toContain("forceFresh: true");
  });

  it("package verify:n1-s3 wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:n1-s3\"");
    expect(uiPkg).toContain("n1s3-native-perf-ipc-maximize-coalesce.contract.test.ts");
  });
});
