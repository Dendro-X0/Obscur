import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  BUDGET_WINDOW_IS_MAXIMIZED_DEBOUNCE_MS,
  N1_IPC_BUDGET_ROWS,
} from "./n1-ipc-budgets";
import { WINDOW_IS_MAXIMIZED_DEBOUNCE_MS } from "./shell/window-tauri";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("N1S2 window IPC coalesce · contract", () => {
  it("design locks debounce + minimize coalesce · no invent Pass", () => {
    const design = readText(
      "specs/backend/n1s2-native-perf-ipc-window-coalesce-design-2026-11.md",
    );
    expect(design).toContain("window_is_maximized");
    expect(design).toContain("window_minimize");
    expect(design).toContain("250");
    expect(design).toContain("verify:n1-s2");
    expect(design).toContain("≠ invent");
  });

  it("budget + helpers wire N1S2 debounce", () => {
    expect(BUDGET_WINDOW_IS_MAXIMIZED_DEBOUNCE_MS).toBe(250);
    expect(WINDOW_IS_MAXIMIZED_DEBOUNCE_MS).toBe(250);
    expect(N1_IPC_BUDGET_ROWS.some((row) => row.id === "windowIsMaximizedDebounceMs")).toBe(true);
    const helpers = readText("apps/desktop-ui/src/shell/window-tauri.ts");
    expect(helpers).toContain("minimizeInFlight");
    expect(helpers).toContain("forceFresh");
    expect(helpers).toContain("clearWindowTauriCoalesceForTests");
    expect(helpers).toContain("N1S2");
  });

  it("TitleBar forceFresh · WindowControls N1S2 stamp comment", () => {
    const title = readText("apps/desktop-ui/src/shell/TitleBar.tsx");
    const controls = readText("apps/desktop-ui/src/shell/WindowControls.tsx");
    expect(title).toContain("forceFresh: true");
    expect(controls).toContain("N1S2");
  });

  it("package verify:n1-s2 wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:n1-s2\"");
    expect(uiPkg).toContain("n1s2-native-perf-ipc-window-coalesce.contract.test.ts");
  });
});
