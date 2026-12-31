import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("V3 product visual messenger shell", () => {
  it("design + frontend spec lock messenger tip · no MainShell", () => {
    const design = readText("specs/backend/v3-product-visual-messenger-design-2026-11.md");
    const spec = readText("docs/frontend-spec-v3-product-visual-messenger.md");
    expect(design).toContain("MessengerShellLayout");
    expect(design).toContain("EmptyThreadView");
    expect(design).toContain("data-obscur-visual");
    expect(design).toContain("_cue_retired_v3");
    expect(design).toContain("Settings/Network pages (V4)");
    expect(spec).toContain("ComposerDock");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("MessengerShellLayout + EmptyThreadView have no Copy product chrome", () => {
    const shell = readText("apps/desktop-ui/src/private-trust/chrome/MessengerShellLayout.tsx");
    const empty = readText("apps/desktop-ui/src/private-trust/chrome/EmptyThreadView.tsx");
    // HFR8 supersedes HFR2/V3 stamp on messenger shell layout.
    expect(shell).toContain('data-obscur-visual="hfr8"');
    expect(shell).toContain("messenger-shell-layout-body");
    expect(shell).not.toContain("copyMessagePlaintext");
    expect(shell).not.toContain("messenger-shell-layout-copy");
    expect(empty).toContain("EmptyThreadSurface");
    expect(empty).toContain('data-testid="empty-open-trust"');
    expect(empty).toContain('data-testid="empty-select-first"');
    expect(empty).not.toContain("copyMessagePlaintext");
    expect(empty).not.toContain("EmptyThreadEmptyCueView");
    expect(empty).not.toContain("empty-open-trust-copy");
    expect(empty).not.toMatch(/from ["']@\/app\/features/);
  });

  it("donor surfaces carry v3 / HFR2 / HFR4 stamps", () => {
    const empty = readText("apps/desktop-ui/src/donor/EmptyThreadSurface.tsx");
    expect(empty).toMatch(/data-obscur-visual["\s:=]+hfr2/);
    expect(empty).not.toMatch(/from ["']@\/app\/features/);
    const frame = readText("apps/desktop-ui/src/donor/ResponsiveShellFrame.tsx");
    expect(frame).toMatch(/data-obscur-visual["\s:=]+hfr4/);
    expect(frame).not.toMatch(/from ["']@\/app\/features/);
    for (const relativePath of [
      "apps/desktop-ui/src/donor/ConversationRowSurface.tsx",
      "apps/desktop-ui/src/donor/MessageBubbleSurface.tsx",
      "apps/desktop-ui/src/donor/ComposerDock.tsx",
      "apps/desktop-ui/src/donor/ThreadColumnFrame.tsx",
    ]) {
      const src = readText(relativePath);
      expect(src).toMatch(/data-obscur-visual["\s:=]+v3/);
      expect(src).not.toMatch(/from ["']@\/app\/features/);
    }
  });

  it("narrow breakpoint + CSS MASTER cues", () => {
    const narrow = readText("apps/desktop-ui/src/private-trust/chrome/narrow-messenger-pane.ts");
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(narrow).toContain("768");
    expect(css).toContain("conversation-row-surface-selected");
    expect(css).toContain("@media (max-width: 768px)");
    expect(css).toContain(".composer-dock");
    expect(css).not.toContain("messenger-shell-layout-copy-strip");
  });

  it("cue pins quarantined · vitest excludes v3 folder", () => {
    const readme = readText("apps/desktop-ui/src/_cue_retired_v3/README.md");
    const vitest = readText("apps/desktop-ui/vitest.config.ts");
    expect(readme).toContain("V3");
    expect(vitest).toContain("_cue_retired_v3");
  });
});
