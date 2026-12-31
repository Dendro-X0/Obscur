/**
 * Remaster boot blank / crash-on-load — Vite optimizeDeps pin (slice 1).
 * ≠ invent native-perf Pass · ≠ MainShell · Soft L3 remount PAUSED.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("remaster boot Vite deps pin", () => {
  it("pins investigation · design · dropdown-menu optimizeDeps.include", () => {
    const investigation = readText(
      "specs/backend/remaster-boot-blank-vite-deps-investigation-2026-12.md",
    );
    const design = readText(
      "specs/backend/remaster-boot-blank-vite-deps-design-2026-12.md",
    );
    const vite = readText("apps/desktop-ui/vite.config.ts");
    const profiles = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");

    expect(investigation).toContain("@radix-ui/react-dropdown-menu");
    expect(investigation).toContain("optimized dependencies changed. reloading");
    expect(design).toContain("optimizeDeps.include");
    expect(design).toContain("@radix-ui/react-dropdown-menu");
    expect(vite).toContain("include: [\"@radix-ui/react-dropdown-menu\"]");
    expect(vite).toContain("exclude: [\"@kinsh/vodozemac-wasm\"]");
    expect(profiles).toContain("@dweb/ui-kit/dropdown-menu");
  });
});
