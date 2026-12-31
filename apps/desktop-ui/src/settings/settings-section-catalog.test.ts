import { describe, expect, it } from "vitest";
import {
  findSettingsSection,
  groupSettingsSections,
  isSettingsSectionId,
  isSettingsTransportTabId,
  resolveSettingsSectionId,
  resolveSettingsTransportTabId,
  settingsNavSectionId,
  SETTINGS_SECTION_GROUPS,
  SETTINGS_SECTIONS,
  SETTINGS_TRANSPORT_TAB_IDS,
} from "./settings-section-catalog";

describe("settings-section-catalog", () => {
  it("lists remaster sections with Protocols under Transport (SPT1)", () => {
    expect(SETTINGS_SECTIONS.map((s) => s.id)).toEqual([
      "identity",
      "appearance",
      "notifications",
      "privacy",
      "security",
      "private-home",
      "protocols",
      "calls",
      "search",
      "data",
      "continuity",
    ]);
  });

  it("assigns IA groups Account · Transport · Device", () => {
    expect(SETTINGS_SECTION_GROUPS.map((g) => g.id)).toEqual([
      "account",
      "transport",
      "device",
    ]);
    expect(findSettingsSection("identity")?.group).toBe("account");
    expect(findSettingsSection("protocols")?.group).toBe("transport");
    expect(findSettingsSection("data")?.group).toBe("device");
    expect(findSettingsSection("continuity")?.group).toBe("device");
  });

  it("groups visible sections in catalog order", () => {
    const grouped = groupSettingsSections(SETTINGS_SECTIONS);
    expect(grouped.map((entry) => entry.group.id)).toEqual([
      "account",
      "transport",
      "device",
    ]);
    expect(grouped[0]!.sections.map((s) => s.id)).toEqual([
      "identity",
      "appearance",
      "notifications",
      "privacy",
      "security",
      "private-home",
    ]);
    expect(grouped[1]!.sections.map((s) => s.id)).toEqual(["protocols"]);
    expect(grouped[2]!.sections.map((s) => s.id)).toContain("continuity");
  });

  it("keeps Nostr · Matrix · Tor as tabs · network deep-link → nostr", () => {
    expect(SETTINGS_TRANSPORT_TAB_IDS).toEqual(["nostr", "matrix", "tor"]);
    expect(isSettingsTransportTabId("matrix")).toBe(true);
    expect(isSettingsTransportTabId("nostr")).toBe(true);
    expect(isSettingsSectionId("matrix")).toBe(true);
    expect(isSettingsSectionId("network")).toBe(true);
    expect(isSettingsSectionId("protocols")).toBe(true);
    expect(findSettingsSection("tor")).toBeNull();
    expect(settingsNavSectionId("tor")).toBe("protocols");
    expect(settingsNavSectionId("network")).toBe("protocols");
    expect(resolveSettingsTransportTabId("network")).toBe("nostr");
    expect(resolveSettingsTransportTabId("protocols")).toBe("nostr");
    expect(resolveSettingsTransportTabId("matrix")).toBe("matrix");
  });

  it("validates section ids", () => {
    expect(isSettingsSectionId("identity")).toBe(true);
    expect(isSettingsSectionId("continuity")).toBe(true);
    expect(isSettingsSectionId("relays")).toBe(false);
    expect(findSettingsSection("protocols")?.label).toBe("Protocols & Network");
    expect(findSettingsSection("appearance")?.label).toBe("Appearance");
  });

  it("resolves unknown to identity and keeps transport aliases", () => {
    expect(resolveSettingsSectionId(undefined)).toBe("identity");
    expect(resolveSettingsSectionId("network")).toBe("network");
    expect(resolveSettingsSectionId("protocols")).toBe("protocols");
    expect(resolveSettingsSectionId("continuity")).toBe("continuity");
    expect(resolveSettingsSectionId("nope")).toBe("identity");
  });
});
