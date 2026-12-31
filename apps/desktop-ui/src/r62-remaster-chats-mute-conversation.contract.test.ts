import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R62 remaster chats mute conversation", () => {
  it("pins design · Soft L3 / Continuity / push invent not claimed", () => {
    const design = readText(
      "specs/backend/r62-remaster-chats-mute-conversation-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r62-remaster-chats-mute-conversation.md");
    expect(design).toContain("setConversationMuted");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-mute-toggle");
  });

  it("wires conversation mutes without MainShell dump", () => {
    const module = readText("apps/desktop-ui/src/private-trust/conversation-mutes.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    const row = readText("apps/desktop-ui/src/private-trust/chrome/ConversationRowView.tsx");
    expect(module).toContain("CONVERSATION_MUTES_STORAGE_PREFIX");
    expect(module).toContain("listMutedConversations");
    expect(module).toContain("isConversationMuted");
    expect(module).toContain("setConversationMuted");
    expect(module).toContain("≠ Soft L3 invent");
    expect(home + threadActions).toContain("chats-mute-toggle");
    expect(home).toContain("setConversationMuted");
    expect(row).toContain("data-muted");
    expect(home).not.toContain("@/app/features");
  });
});
