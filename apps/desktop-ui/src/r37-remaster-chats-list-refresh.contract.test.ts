import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R37 remaster chats list refresh", () => {
  it("pins design · Soft L3 Fixed / delivered invent not claimed", () => {
    const design = readText(
      "specs/backend/r37-remaster-chats-list-refresh-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r37-remaster-chats-list-refresh.md");
    expect(design).toContain("Refresh");
    expect(design).toContain("not claimed");
    expect(design).toContain("delivered invent");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("conversation-list-refresh");
    expect(spec).toContain("message-thread-refresh");
  });

  it("wires refresh without PWA dump or delivered invent", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText(
      "apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx",
    );
    expect(home).toContain("conversation-list-refresh");
    expect(threadActions).toContain("message-thread-refresh");
    expect(home).toContain("refreshConversations");
    expect(home).toContain("refreshThread");
    expect(home).toContain("≠ delivered invent");
    expect(home).not.toContain("@/app/features");
  });
});
