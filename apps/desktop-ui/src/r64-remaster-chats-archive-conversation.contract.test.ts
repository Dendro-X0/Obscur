import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R64 remaster chats archive / hide conversation", () => {
  it("pins design · Soft L3 / Continuity / peer archive invent not claimed", () => {
    const design = readText(
      "specs/backend/r64-remaster-chats-archive-conversation-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r64-remaster-chats-archive-conversation.md");
    expect(design).toContain("setConversationArchived");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-archive-toggle");
    expect(spec).toContain("chats-show-archived");
  });

  it("wires conversation archives without MainShell dump", () => {
    const module = readText("apps/desktop-ui/src/private-trust/conversation-archives.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    const row = readText("apps/desktop-ui/src/private-trust/chrome/ConversationRowView.tsx");
    expect(module).toContain("CONVERSATION_ARCHIVES_STORAGE_PREFIX");
    expect(module).toContain("listArchivedConversations");
    expect(module).toContain("isConversationArchived");
    expect(module).toContain("setConversationArchived");
    expect(module).toContain("≠ Soft L3 invent");
    expect(home + threadActions).toContain("chats-archive-toggle");
    expect(home).toContain("chats-show-archived");
    expect(home).toContain("setConversationArchived");
    expect(row).toContain("data-archived");
    expect(home).not.toContain("@/app/features");
  });
});
