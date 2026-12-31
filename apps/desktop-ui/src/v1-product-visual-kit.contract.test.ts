import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("V1 product visual kit primitives", () => {
  it("design + frontend spec lock five primitives only", () => {
    const design = readText("specs/backend/v1-product-visual-kit-primitives-design-2026-11.md");
    const spec = readText("docs/frontend-spec-v1-product-visual-kit.md");
    expect(design).toContain("Button");
    expect(design).toContain("Input");
    expect(design).toContain("Dialog");
    expect(design).toContain("Toast");
    expect(design).toContain("EmptyState");
    expect(design).toContain("data-obscur-kit");
    expect(design).toContain("Auth door rewrite (V2)");
    expect(spec).toContain("motion-reduce");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Button Input Dialog Toast Empty carry v1 kit marker + MASTER cues", () => {
    const button = readText("packages/ui-kit/src/components/button.tsx");
    const input = readText("packages/ui-kit/src/components/input.tsx");
    const dialog = readText("packages/ui-kit/src/components/dialog.tsx");
    const toast = readText("packages/ui-kit/src/components/toast.tsx");
    const empty = readText("packages/ui-kit/src/components/empty-state.tsx");

    for (const src of [button, input, dialog, toast, empty]) {
      expect(src).toContain('data-obscur-kit="v1"');
      expect(src).not.toMatch(/from ["']@\/app\/features/);
    }

    expect(button).toContain("bg-gradient-primary");
    expect(button).toContain("motion-reduce:active:scale-100");
    expect(button).toContain("bg-gradient-card");
    expect(input).toContain("bg-gradient-card");
    expect(input).toContain("focus-visible:ring-ring");
    expect(dialog).toContain("backdrop-blur-sm");
    expect(dialog).toContain("rounded-2xl");
    expect(dialog).toContain("bg-gradient-card");
    expect(toast).toContain("bg-gradient-card");
    expect(toast).toContain("obscur-motion-base");
    expect(empty).toContain("min-h-[280px]");
    expect(empty).toContain("sm:min-h-[400px]");
    expect(empty).toContain("bg-gradient-card");
  });

  it("MASTER still forbids cue-mine product face", () => {
    const master = readText("design-system/MASTER.md");
    expect(master).toContain("Copy / Copy-copy");
    expect(master).toContain("packages/ui-kit");
  });
});
