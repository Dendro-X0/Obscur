/**
 * K53 / #2116 — markConversationUnread kernel + remaster wire.
 * Soft L3 invent not claimed · Tor Verified not claimed · push invent not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K36_DM_METHODS } from "./k36-remaster-ipc-consumer-allowlist";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K53 markConversationUnread", () => {
  it("pins design · IPC/K36 · DmStore · remaster ports · home toggle", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k53-mark-conversation-unread-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K53");
    expect(design).toContain("markConversationUnread");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    expect(K36_DM_METHODS).toContain("markConversationUnread");

    const ipc = readFileSync(
      join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs"),
      "utf8",
    );
    expect(ipc).toContain('"markConversationUnread"');

    const contracts = readFileSync(
      join(REPO_ROOT, "packages/obscur-engine-contracts/src/dm-engine-methods.ts"),
      "utf8",
    );
    expect(contracts).toContain("buildDmMarkConversationUnreadRequest");
    expect(contracts).toContain("markConversationUnread");

    const store = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/dm-store-ports.ts"),
      "utf8",
    );
    expect(store).toContain("markConversationUnread");

    const native = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(native).toContain("dmStore.markConversationUnread");
    expect(native).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("markConversationUnread");
  });
});
