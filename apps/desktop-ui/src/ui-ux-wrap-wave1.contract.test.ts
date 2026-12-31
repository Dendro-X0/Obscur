/**
 * UXW1 — Phase 3 UI/UX wrap (T5 progress · T11 toast · status strip).
 * Soft L3 invent not claimed · Pass invent false · MainShell dump false · hallmark floor only.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { UI_UX_WRAP_WAVE1_STAMP } from "./ui-ux-wrap-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("UXW1 Phase 3 UI/UX wrap", () => {
  it("stamps uxw1 · wires T5/T11 · no MainShell dump · no zinc bleach on status strip", () => {
    expect(UI_UX_WRAP_WAVE1_STAMP).toBe("uxw1");

    const toastHost = readText("apps/desktop-ui/src/shell/RemasterToastHost.tsx");
    expect(toastHost).toContain("UI_UX_WRAP_WAVE1_STAMP");
    expect(toastHost).toContain("remaster-toast-host--uxw1");

    const progress = readText("apps/desktop-ui/src/shell/RemasterBusyProgress.tsx");
    expect(progress).toContain("remaster-busy-progress--uxw1");

    const strip = readText(
      "apps/desktop-ui/src/private-trust/chrome/ProductStatusStrip.tsx",
    );
    expect(strip).toContain("pt-product-status-strip--uxw1");
    expect(strip).toContain("text-muted-foreground");
    expect(strip).not.toContain("text-zinc-600");
    expect(strip).not.toMatch(/from ["']@\/app\/features/);

    const continuity = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(continuity).toContain("RemasterBusyProgress");
    expect(continuity).toContain("continuity-busy-progress");
    expect(continuity).toContain("toast.success");
    expect(continuity).toContain("UI_UX_WRAP_WAVE1_STAMP");

    const groups = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(groups).toContain("toast.success");
    expect(groups).toContain("Left");

    const composer = readText(
      "apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx",
    );
    expect(composer).toContain("composer-busy-progress");
    expect(composer).toContain("RemasterBusyProgress");
  });

  it("pins dual-theme UXW1 CSS · hallmark floor (no #fff bleach fills)", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"))).toBe(true);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".remaster-toast-host--uxw1");
    expect(css).toContain(".remaster-busy-progress--uxw1");
    expect(css).toContain(".pt-product-status-strip--uxw1");
    expect(css).not.toMatch(/\.remaster-busy-progress--uxw1\s*\{[^}]*background:\s*#fff/s);
    expect(css).not.toMatch(/\.pt-product-status-strip--uxw1\s*\{[^}]*background:\s*#fff/s);
  });
});
