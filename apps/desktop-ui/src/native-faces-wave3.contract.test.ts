import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  NATIVE_FACES_WAVE3,
  NATIVE_FACES_WAVE3_INVENT_CONTACTS,
  NATIVE_FACES_WAVE3_MAIN_SHELL_DUMP,
  NATIVE_FACES_WAVE3_NAMED_ASK,
  NATIVE_FACES_WAVE3_OWNER,
  NATIVE_FACES_WAVE3_PASS_INVENT,
  NATIVE_FACES_WAVE3_PROOF_GATE,
  NATIVE_FACES_WAVE3_PROTOCOL_AGNOSTIC,
  NATIVE_FACES_WAVE3_SOFT_L3_INVENT,
  NATIVE_FACES_WAVE3_STAMP,
  NATIVE_FACES_WAVE3_SURFACES,
} from "./native-faces-wave3";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("native faces Wave 3 · thread CRM · Settings blocklist", () => {
  it("pins design · frontend · honesty", () => {
    const design = "specs/backend/native-faces-wave3-design-2026-12.md";
    const spec = "docs/frontend-spec-native-faces-wave3.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-NO-INVENT-CONTACTS");
    expect(readText(design)).toContain("thread CRM");
    expect(readText(spec)).toContain("verify:native-faces-wave3");
    expect(readText(spec)).toContain("settings-blocklist-crm--nfw3");
    expect(NATIVE_FACES_WAVE3).toBe(true);
    expect(NATIVE_FACES_WAVE3_PASS_INVENT).toBe(false);
    expect(NATIVE_FACES_WAVE3_INVENT_CONTACTS).toBe(false);
    expect(NATIVE_FACES_WAVE3_SOFT_L3_INVENT).toBe(false);
    expect(NATIVE_FACES_WAVE3_MAIN_SHELL_DUMP).toBe(false);
    expect(NATIVE_FACES_WAVE3_PROTOCOL_AGNOSTIC).toBe(true);
    expect(NATIVE_FACES_WAVE3_NAMED_ASK).toBe("native faces Wave 3");
    expect(NATIVE_FACES_WAVE3_PROOF_GATE).toBe("verify:native-faces-wave3");
    expect(NATIVE_FACES_WAVE3_OWNER).toContain("BlocklistCrmPanel");
    expect(NATIVE_FACES_WAVE3_STAMP).toBe("nfw3");
    expect(NATIVE_FACES_WAVE3_SURFACES).toContain("thread-open-connection-profile");
  });

  it("wires thread Connection Profile · Settings blocklist · no features dump", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const threadActions = readText("apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx");
    expect(home).toContain("ConnectionProfilePanel");
    expect(home + threadActions).toContain("thread-view-connection-profile");
    expect(home).toContain("threadProfilePeer");
    expect(home).toContain("trustPorts={props.trustPorts}");
    expect(home).not.toMatch(/from ["']@\/app\/features/);

    const header = readText("apps/desktop-ui/src/donor/ThreadHeaderBar.tsx");
    expect(header).toContain("onOpenProfile");
    expect(header).toContain("thread-open-connection-profile");

    const blocklist = readText("apps/desktop-ui/src/settings/BlocklistCrmPanel.tsx");
    expect(blocklist).toContain("settings-blocklist-crm--nfw3");
    expect(blocklist).toContain("unblockPeer");
    expect(blocklist).toContain("Messages never invent contacts");
    expect(blocklist).not.toMatch(/from ["']@\/app\/features/);

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("BlocklistCrmPanel");
    expect(settings).toContain("trustPorts");
    expect(settings).not.toMatch(/from ["']@\/app\/features/);

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("thread-header-bar-title-btn");
    expect(css).toContain("settings-blocklist-crm-row");
  });
});
