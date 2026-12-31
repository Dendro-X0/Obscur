import { describe, expect, it } from "vitest";
import {
  SETTINGS_STRANGER_ADVANCED_SECTION_IDS,
  SETTINGS_STRANGER_PRIMARY_SECTION_IDS,
} from "../settings-visual-donor-wave3";
import { SETTINGS_SECTIONS } from "./settings-section-catalog";
import {
  DEMO_FACE_HIDDEN_SETTINGS_SECTION_IDS,
  filterSettingsSections,
  settingsSectionsForFace,
} from "./filter-settings-sections";

describe("filter-settings-sections (R93 / A3 / SVD3 / SPT1)", () => {
  it("returns all when query empty", () => {
    expect(filterSettingsSections(SETTINGS_SECTIONS, "  ")).toEqual(SETTINGS_SECTIONS);
  });

  it("filters by label case-insensitively", () => {
    expect(filterSettingsSections(SETTINGS_SECTIONS, "PRIVACY").map((s) => s.id)).toEqual([
      "privacy",
    ]);
  });

  it("filters by id", () => {
    expect(filterSettingsSections(SETTINGS_SECTIONS, "private-home").map((s) => s.id)).toEqual([
      "private-home",
    ]);
  });

  it("filters Transport group to Protocols row (SPT1)", () => {
    expect(filterSettingsSections(SETTINGS_SECTIONS, "transport").map((s) => s.id)).toEqual([
      "protocols",
    ]);
  });

  it("matches Protocols when querying Matrix / Tor / Network / relay", () => {
    expect(filterSettingsSections(SETTINGS_SECTIONS, "matrix").map((s) => s.id)).toEqual([
      "protocols",
    ]);
    expect(filterSettingsSections(SETTINGS_SECTIONS, "tor").map((s) => s.id)).toEqual([
      "protocols",
    ]);
    expect(filterSettingsSections(SETTINGS_SECTIONS, "relay").map((s) => s.id)).toEqual([
      "protocols",
    ]);
  });

  it("demo face shows full catalog · Protocols · former Advanced ids", () => {
    expect(DEMO_FACE_HIDDEN_SETTINGS_SECTION_IDS).toEqual([]);
    expect(settingsSectionsForFace(SETTINGS_SECTIONS, { demoFace: false })).toEqual(
      SETTINGS_SECTIONS,
    );
    const visible = settingsSectionsForFace(SETTINGS_SECTIONS, { demoFace: true }).map(
      (s) => s.id,
    );
    expect(visible).toEqual(SETTINGS_SECTIONS.map((s) => s.id));
    expect(visible).toContain("protocols");
    expect(visible).not.toContain("matrix");
    expect(visible).not.toContain("tor");
    for (const id of SETTINGS_STRANGER_PRIMARY_SECTION_IDS) {
      expect(visible).toContain(id);
    }
    for (const id of SETTINGS_STRANGER_ADVANCED_SECTION_IDS) {
      expect(visible).toContain(id);
    }
  });
});
