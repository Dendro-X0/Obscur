import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R50 remaster chats message search", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r50-remaster-chats-message-search-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r50-remaster-chats-message-search.md");
    expect(design).toContain("MessageSearchPanel");
    expect(design).toContain("indexDocument");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-message-search");
    expect(spec).toContain("chats-message-search-open");
  });

  it("wires chats search + open hit without PWA dump", () => {
    const lab = readText("apps/desktop-ui/src/search/lab-message-search-ports.ts");
    const panel = readText("apps/desktop-ui/src/search/MessageSearchPanel.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(lab).toContain("indexDocument");
    expect(panel).toContain("MessageSearchPanel");
    expect(panel).toContain("onOpenHit");
    expect(home).toContain("MessageSearchPanel");
    expect(home).toContain("onOpenSearchHit");
    expect(home).toContain("chats");
    expect(home).not.toContain("@/app/features");
    expect(settings).toContain("onOpenSearchHit");
    expect(settings).toContain("settings-message-search-open");
  });
});
