import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R7 remaster chat density", () => {
  it("pins R7 design claim language", () => {
    const design = readText("specs/backend/r7-remaster-chat-density-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r7-remaster-chat-density.md");
    expect(design).toContain("L-CHATS-PRIMARY");
    expect(design).toContain("Enter sends");
    expect(design).toContain("verify:r7");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("message-thread-end");
    expect(spec).toContain("Enter sends");
  });

  it("wires composer Enter-send + thread scroll without PWA features", () => {
    const composer = readText("apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const row = readText("apps/desktop-ui/src/private-trust/chrome/ConversationRowView.tsx");
    expect(composer).toContain("onKeyDown");
    expect(composer).toContain('event.key !== "Enter"');
    expect(composer).toContain("Shift+Enter");
    expect(composer).toContain('data-testid="composer-hint"');
    expect(composer).not.toMatch(/from ["']@\/app\/features/);
    expect(home).toContain('data-testid="message-thread-end"');
    expect(home).toContain("scrollIntoView");
    expect(home).not.toContain("@/app/features");
    expect(row).toContain("h-9 w-9");
  });
});
