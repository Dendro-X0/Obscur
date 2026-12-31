import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R16 remaster composer / chat density", () => {
  it("pins design + frontend spec · Soft L3 Fixed not claimed", () => {
    const design = readText("specs/backend/r16-remaster-composer-density-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r16-remaster-composer-density.md");
    expect(design).toContain("verify:r16");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("not** claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("data-density");
  });

  it("wires density through composer · rows · bubbles without PWA dump", () => {
    const composer = readText("apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx");
    const row = readText("apps/desktop-ui/src/private-trust/chrome/ConversationRowView.tsx");
    const bubble = readText("apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(composer).toContain("data-density");
    expect(composer).toContain('density === "compact"');
    expect(composer).toContain("Enter · Shift+Enter");
    expect(row).toContain("data-density");
    expect(row).toContain("h-9 w-9");
    expect(row).toContain("h-7 w-7");
    expect(bubble).toContain("data-density");
    expect(home).toContain("chatDensity");
    expect(home).toContain("density={chatDensity}");
    expect(home).not.toContain("@/app/features");
    expect(composer).not.toMatch(/from ["']@\/app\/features/);
  });
});
