import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R58 remaster chats pin conversation", () => {
  it("pins design · Soft L3 / Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r58-remaster-chats-pin-conversation-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r58-remaster-chats-pin-conversation.md");
    expect(design).toContain("setConversationPinned");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Continuity Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("chats-pin-conversation");
  });

  it("wires conversation pins without MainShell dump", () => {
    const module = readText("apps/desktop-ui/src/private-trust/conversation-pins.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    const row = readText("apps/desktop-ui/src/private-trust/chrome/ConversationRowView.tsx");
    expect(module).toContain("CONVERSATION_PINS_STORAGE_PREFIX");
    expect(module).toContain("setConversationPinned");
    expect(module).toContain("≠ Soft L3 invent");
    expect(home + threadActions).toContain("chats-pin-conversation");
    expect(home).toContain("setConversationPinned");
    expect(row).toContain("data-pinned");
    expect(home).not.toContain("@/app/features");
  });
});
