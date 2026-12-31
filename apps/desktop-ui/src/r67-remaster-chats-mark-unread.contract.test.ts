import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R67 remaster chats mark unread locally", () => {
  it("pins design · Soft L3 / Continuity / push invent not claimed", () => {
    const design = readText(
      "specs/backend/r67-remaster-chats-mark-unread-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r67-remaster-chats-mark-unread.md");
    expect(design).toContain("setConversationUnread");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-unread-toggle");
  });

  it("wires conversation unread without MainShell dump", () => {
    const module = readText("apps/desktop-ui/src/private-trust/conversation-unread.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    const row = readText("apps/desktop-ui/src/private-trust/chrome/ConversationRowView.tsx");
    expect(module).toContain("CONVERSATION_UNREAD_STORAGE_PREFIX");
    expect(module).toContain("listUnreadConversations");
    expect(module).toContain("isConversationUnread");
    expect(module).toContain("setConversationUnread");
    expect(module).toContain("≠ Soft L3 invent");
    expect(home + threadActions).toContain("chats-unread-toggle");
    expect(home).toContain("setConversationUnread");
    expect(row).toContain("data-unread");
    expect(home).not.toContain("@/app/features");
  });
});
