import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Remaster custom title bar must mount in App; Soft L3 not claimed.
 */
describe("desktop-ui TitleBar chrome", () => {
  const root = path.resolve(__dirname, "..");
  const appSource = readFileSync(path.join(root, "App.tsx"), "utf8");
  const titleBarSource = readFileSync(path.join(root, "shell/TitleBar.tsx"), "utf8");
  const controlsSource = readFileSync(path.join(root, "shell/WindowControls.tsx"), "utf8");
  const tauriHelpers = readFileSync(path.join(root, "shell/window-tauri.ts"), "utf8");
  const libRs = readFileSync(
    path.resolve(root, "../../desktop/src-tauri/src/lib.rs"),
    "utf8",
  );

  it("App mounts TitleBar and Tauri stays frameless", () => {
    expect(appSource).toContain('from "./shell/TitleBar"');
    expect(appSource).toContain("<TitleBar");
    expect(titleBarSource).toContain("data-tauri-drag-region");
    expect(controlsSource).toContain("windowMinimize");
    expect(controlsSource).toContain("windowMaximize");
    expect(controlsSource).toContain("windowClose");
    expect(tauriHelpers).toContain('"window_minimize"');
    expect(tauriHelpers).toContain('"window_maximize"');
    expect(tauriHelpers).toContain('"window_close"');
    expect(libRs).toMatch(/\.decorations\(false\)/);
  });

  it("R12 profile chip is remaster-owned (no PWA switcher dump)", () => {
    expect(titleBarSource).toContain("TitleBarProfileChip");
    expect(titleBarSource).not.toContain("@/app/features");
    expect(titleBarSource).not.toMatch(/from ["'].*title-bar-profile-switcher/);
    expect(appSource).toContain("onTitleBarChromeChange");
  });
});
