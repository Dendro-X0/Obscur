/**
 * K47 / #2110 — dm.getConversation single-row · port subtracts list-scan.
 * Soft L3 invent not claimed · Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K36_DM_METHODS } from "./k36-remaster-ipc-consumer-allowlist";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K47 get conversation single-row", () => {
  it("pins design · IPC · MessagingPort uses get_conversation", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k47-get-conversation-single-row-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K47");
    expect(design).toContain("get_conversation");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    expect(K36_DM_METHODS).toContain("getConversation");

    const messaging = readFileSync(
      join(REPO_ROOT, "packages/libobscur/src/ports/messaging.rs"),
      "utf8",
    );
    expect(messaging).toContain("get_conversation");
    expect(messaging).toContain("fn touch_conversation_from_message");
    expect(messaging).not.toMatch(
      /touch_conversation_from_message[\s\S]*?get_conversations\(/,
    );

    const native = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/native-dm-store-ports.ts"),
      "utf8",
    );
    expect(native).toContain("getConversation");
    expect(native).toContain("buildDmGetConversationRequest");
  });
});
