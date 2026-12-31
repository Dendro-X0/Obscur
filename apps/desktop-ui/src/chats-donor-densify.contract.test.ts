/**
 * Chats donor densify — collapse operator laundry · Soft L3 invent not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));

const read = (relativePath: string): string => (
  readFileSync(join(HERE, relativePath), "utf8")
);

describe("chats donor densify (legacy Obscur essentials)", () => {
  it("collapses list operator laundry behind List tools disclosure", () => {
    const home = read("./private-trust/PrivateTrustHome.tsx");
    const css = read("./styles.css");
    expect(home).toContain('data-testid="chats-list-operator-tools"');
    expect(home).toContain('data-lab-soak-panel="true"');
    expect(home).toContain("chats-list-operator-tools-summary");
    expect(home).toContain("conversation-list-refresh");
    expect(home).toContain("chats-clear-mutes");
    expect(css).toContain(".pt-chats-list-operator-tools");
    expect(css).toContain('[data-testid="chats-list-operator-tools"]');
  });

  it("keeps Call/Video primary and parks thread laundry in More", () => {
    const home = read("./private-trust/PrivateTrustHome.tsx");
    const actions = read("./private-trust/chrome/ChatsThreadHeaderActions.tsx");
    expect(home).toContain("ChatsThreadHeaderActions");
    expect(home).toContain("actions={threadHeaderActions}");
    expect(actions).toContain('data-testid="voice-call-start"');
    expect(actions).toContain('data-testid="voice-video-start"');
    expect(actions).toContain('data-testid="chats-thread-more"');
    expect(actions).toContain("chats-mute-toggle");
    expect(actions).toContain("chats-clear-history");
  });
});
