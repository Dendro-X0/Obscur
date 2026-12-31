/**
 * DIS1 — densify invent Soft L3 demote.
 * Soft L3 invent laundry off product chrome · Soft L3 Pass invent false · MainShell dump false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DENSIFY_INVENT_SOFT_L3_MAIN_SHELL_DUMP,
  DENSIFY_INVENT_SOFT_L3_PASS_INVENT,
  DENSIFY_INVENT_SOFT_L3_SOFT_L3_INVENT,
  DENSIFY_INVENT_SOFT_L3_WAVE1_STAMP,
} from "./densify-invent-soft-l3-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("DIS1 / densify invent Soft L3 demote", () => {
  it("stamps dis1 · wires composer/triage/pending · invent laundry demoted · no MainShell", () => {
    expect(DENSIFY_INVENT_SOFT_L3_WAVE1_STAMP).toBe("dis1");
    expect(DENSIFY_INVENT_SOFT_L3_PASS_INVENT).toBe(false);
    expect(DENSIFY_INVENT_SOFT_L3_SOFT_L3_INVENT).toBe(false);
    expect(DENSIFY_INVENT_SOFT_L3_MAIN_SHELL_DUMP).toBe(false);

    const helper = readText("apps/desktop-ui/src/private-trust/chrome/stranger-product-status.ts");
    expect(helper).toContain("splitDensifyInventSoftL3Status");
    expect(helper).toContain("DIS1");

    const composer = readText("apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx");
    expect(composer).toContain("splitDensifyInventSoftL3Status");
    expect(composer).toContain("composer-status-lab-honesty");
    expect(composer).toContain("DENSIFY_INVENT_SOFT_L3_WAVE1_STAMP");
    expect(composer).not.toMatch(/from ["']@\/app\/features/);

    const triage = readText("apps/desktop-ui/src/private-trust/chrome/TriageInboxView.tsx");
    expect(triage).toContain("Blocked on this device");
    expect(triage).toContain("Connection requests");
    expect(triage).toContain("Non-contacts waiting for Accept");
    expect(triage).toContain("data-lab-soak-panel");
    expect(triage).toMatch(/Blocked on this device · Soft L3 invent not claimed/);
    expect(triage).toContain("triage-inbox-open-profile");

    const gate = readText("apps/desktop-ui/src/private-trust/chrome/ConnectionRequestThreadGate.tsx");
    expect(gate).toContain("connection-request-thread-gate");
    expect(gate).toContain("Accept to open messaging in Chats");

    const pending = readText("apps/desktop-ui/src/donor/ComposerPendingAttachmentsSurface.tsx");
    expect(pending).toContain("composer-pending-honesty-lab");
    expect(pending).toContain("Staged on this device");
    expect(pending).toMatch(
      /composer-pending-honesty[\s\S]*?Staged on this device\s*<\/p>/,
    );
    expect(pending).not.toMatch(
      /composer-pending-honesty"[\s\S]*?Soft L3 invent not claimed\s*<\/p>/,
    );

    const tip = "docs/handoffs/session-checkpoint-2026-12-11-densify-invent-soft-l3-wave1.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("dis1");
    expect(readText(tip)).toContain("Pass invent false");
  });
});
