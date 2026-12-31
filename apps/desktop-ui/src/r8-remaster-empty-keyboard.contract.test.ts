import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R8 remaster empty + keyboard", () => {
  it("pins R8 design claim language", () => {
    const design = readText("specs/backend/r8-remaster-empty-keyboard-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r8-remaster-empty-keyboard.md");
    expect(design).toContain("L-INPUT-SAFE");
    expect(design).toContain("stepConversationSelection");
    expect(design).toContain("verify:r8");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("empty-clear-filter");
    expect(spec).toContain("empty-focus-composer");
  });

  it("wires empty CTAs + keyboard nav without PWA features", () => {
    const empty = readText("apps/desktop-ui/src/private-trust/chrome/EmptyThreadView.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const step = readText("apps/desktop-ui/src/private-trust/chrome/step-conversation-selection.ts");
    expect(empty).toContain("filter-empty");
    expect(empty).toContain('data-testid="empty-clear-filter"');
    expect(empty).toContain('data-testid="empty-focus-composer"');
    expect(home).toContain("stepConversationSelection");
    expect(home).toContain("isTypingTarget");
    expect(home).toContain('variant="filter-empty"');
    expect(home).toContain("onFocusComposer");
    expect(home).toContain("focusComposer");
    expect(home).not.toContain("@/app/features");
    expect(step).toContain("stepConversationSelection");
    expect(step).not.toMatch(/from ["']@\/app\/features/);
  });
});
