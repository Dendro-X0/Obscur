import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R12 remaster TitleBar profile chip", () => {
  it("pins design · Soft L3 Fixed / multi-profile Pass not claimed", () => {
    const design = readText("specs/backend/r12-remaster-titlebar-profile-chip-design-2026-11.md");
    expect(design).toContain("verify:r12");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("not** claimed");
    expect(design).toContain("≠ multi-profile Pass");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
  });

  it("wires TitleBar chip + AuthDoor chrome without PWA features dump", () => {
    const titleBar = readText("apps/desktop-ui/src/shell/TitleBar.tsx");
    const chip = readText("apps/desktop-ui/src/shell/TitleBarProfileChip.tsx");
    const auth = readText("apps/desktop-ui/src/auth/AuthDoor.tsx");
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(titleBar).toContain("TitleBarProfileChip");
    expect(titleBar).toContain("chrome");
    expect(chip).toContain("titlebar-profile-chip");
    expect(chip).toContain("titlebar-lock");
    expect(chip).not.toContain("@/app/features");
    expect(chip).not.toContain("TitleBarProfileSwitcher");
    expect(auth).toContain("onTitleBarChromeChange");
    expect(auth).not.toContain("@/app/features");
    expect(app).toContain("onTitleBarChromeChange");
    expect(app).toContain("chrome={titleBarChrome}");
    expect(app).not.toContain("@/app/features");
  });
});
