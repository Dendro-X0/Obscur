import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE2,
  STRANGER_FIRST_IMPRESSION_WAVE2_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE2_INVENT_AESTHETIC,
  STRANGER_FIRST_IMPRESSION_WAVE2_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE2_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE2_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE2_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE2_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE2_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE2_SURFACES,
} from "./stranger-first-impression-wave2";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("stranger first impression Wave 2 · five doors", () => {
  it("pins design · law · honesty", () => {
    const design = "specs/backend/stranger-first-impression-wave2-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave2.md";
    const law = "docs/program/stranger-first-impression-law-2026-12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, law))).toBe(true);
    expect(readText(design)).toContain("L-STRANGER-FIRST");
    expect(readText(design)).toContain("Chats");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave2");
    expect(STRANGER_FIRST_IMPRESSION_WAVE2).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE2_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE2_INVENT_AESTHETIC).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE2_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE2_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE2_NAMED_ASK).toBe("stranger first impression Wave 2");
    expect(STRANGER_FIRST_IMPRESSION_WAVE2_PROOF_GATE).toBe("verify:stranger-first-impression-wave2");
    expect(STRANGER_FIRST_IMPRESSION_WAVE2_OWNER).toContain("PrivateTrustHome");
    expect(STRANGER_FIRST_IMPRESSION_WAVE2_STAMP).toBe("sfi2");
    expect([...STRANGER_FIRST_IMPRESSION_WAVE2_SURFACES]).toEqual([
      "pt-home--sfi2",
      "network-door--sfi2",
      "storage-door--sfi2",
      "community-home--sfi2",
      "community-manage--sfi2",
      "settings-door--sfi2",
    ]);
  });

  it("wires five-door stranger densify · no features dump", () => {
    const chats = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(chats).toContain("pt-home--sfi2");
    expect(chats).toContain("STRANGER_FIRST_IMPRESSION_WAVE2_STAMP");
    expect(chats).not.toMatch(/from ["']@\/app\/features/);

    const network = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(network).toContain("network-door--sfi2");
    expect(network).toContain("data-lab-soak-panel=\"true\"");
    expect(network).not.toMatch(/from ["']@\/app\/features/);

    const files = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(files).toContain("storage-door--sfi2");
    expect(files).toContain("props.demoFace === true ? null");
    expect(files).toContain("storage-attach");
    expect(files).not.toMatch(/from ["']@\/app\/features/);

    const community = readText("apps/desktop-ui/src/groups/CommunityHomePanel.tsx");
    expect(community).toContain("community-home--sfi2");
    const manage = readText("apps/desktop-ui/src/groups/CommunityManageDoor.tsx");
    expect(manage).toContain("community-manage--sfi2");

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("settings-door--sfi2");
    expect(settings).toContain("props.demoFace !== true");
    expect(settings).toContain("ProfilesHonestyPanel");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("pt-home--sfi2");
    expect(css).toContain("network-door--sfi2");
    expect(css).toContain("storage-door--sfi2");
    expect(css).toContain("settings-door--sfi2");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave2");
  });
});
