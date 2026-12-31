import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  CHAT_THREAD_PARITY_CTP1,
  CHAT_THREAD_PARITY_CTP1_INVENT_AESTHETIC,
  CHAT_THREAD_PARITY_CTP1_MAIN_SHELL_DUMP,
  CHAT_THREAD_PARITY_CTP1_MULTIPARTY_SYNC_PASS,
  CHAT_THREAD_PARITY_CTP1_NAMED_ASK,
  CHAT_THREAD_PARITY_CTP1_OWNER,
  CHAT_THREAD_PARITY_CTP1_PASS_INVENT,
  CHAT_THREAD_PARITY_CTP1_PROOF_GATE,
  CHAT_THREAD_PARITY_CTP1_SOFT_L3_INVENT,
  CHAT_THREAD_PARITY_CTP1_STAMP,
  CHAT_THREAD_PARITY_CTP1_SURFACES,
} from "./chat-thread-parity-ctp1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("chat-thread-parity-ctp1 · Groups ↔ DM shared thread chrome", () => {
  it("pins design · frontend · invent false", () => {
    const design = "specs/backend/chat-thread-parity-ctp1-design-2026-12.md";
    const spec = "docs/frontend-spec-chat-thread-parity-ctp1.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("ThreadHeaderBar");
    expect(readText(design)).toContain("L-NO-INVENT-FACE");
    expect(readText(spec)).toContain("verify:chat-thread-parity-ctp1");
    expect(CHAT_THREAD_PARITY_CTP1).toBe(true);
    expect(CHAT_THREAD_PARITY_CTP1_PASS_INVENT).toBe(false);
    expect(CHAT_THREAD_PARITY_CTP1_MAIN_SHELL_DUMP).toBe(false);
    expect(CHAT_THREAD_PARITY_CTP1_INVENT_AESTHETIC).toBe(false);
    expect(CHAT_THREAD_PARITY_CTP1_MULTIPARTY_SYNC_PASS).toBe(false);
    expect(CHAT_THREAD_PARITY_CTP1_SOFT_L3_INVENT).toBe(false);
    expect(CHAT_THREAD_PARITY_CTP1_NAMED_ASK).toBe("chat-thread-parity-ctp1");
    expect(CHAT_THREAD_PARITY_CTP1_PROOF_GATE).toBe("verify:chat-thread-parity-ctp1");
    expect(CHAT_THREAD_PARITY_CTP1_OWNER).toContain("GroupsDoor");
    expect(CHAT_THREAD_PARITY_CTP1_STAMP).toBe("ctp1");
    expect([...CHAT_THREAD_PARITY_CTP1_SURFACES]).toEqual([
      "ThreadHeaderBar",
      "EmptyThreadView",
      "ComposerView",
      "groups-room-workspace--ctp1",
    ]);
  });

  it("wires Groups chat face through shared chrome · no features dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("ThreadHeaderBar");
    expect(door).toContain("EmptyThreadView");
    expect(door).toContain("ComposerView");
    expect(door).toContain("ComposerDock");
    expect(door).toContain("groups-room-workspace--ctp1");
    expect(door).toContain("CHAT_THREAD_PARITY_CTP1_STAMP");
    expect(door).toContain("data-chat-thread-parity");
    expect(door).toContain("groups-thread-empty");
    expect(door).toContain("groups-thread-composer");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("ThreadHeaderBar");
    expect(home).toContain("ComposerView");
    expect(home).toContain("EmptyThreadView");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("groups-room-workspace--ctp1");
    expect(css).toContain("CTP1");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:chat-thread-parity-ctp1");
  });
});
