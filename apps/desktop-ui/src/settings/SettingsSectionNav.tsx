import { useEffect, useMemo, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { SettingsSectionNavSurface } from "../donor/SettingsSectionNavSurface";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { SETTINGS_VISUAL_DONOR_WAVE3_STAMP } from "../settings-visual-donor-wave3";
import {
  settingsGroupLabelKey,
  settingsSectionLabelKey,
  useRemasterI18n,
} from "../i18n";
import {
  filterSettingsSections,
  settingsSectionsForFace,
} from "./filter-settings-sections";
import {
  groupSettingsSections,
  SETTINGS_SECTIONS,
  type SettingsSectionId,
} from "./settings-section-catalog";

/**
 * U2 / PD2 / V4 / A3 / SVD1 / SVD3 / HFR28 / pb8v1 — Settings tablist.
 * Donor chrome via SettingsSectionNavSurface · full catalog always · ≠ Soft L3 invent · ≠ Search rewrite.
 */

export type SettingsSectionNavProps = Readonly<{
  activeSection: SettingsSectionId;
  onSectionChange: (id: SettingsSectionId) => void;
  /** Retained for callers · no longer gates section visibility. */
  demoFace?: boolean;
  /** SVD1 — mobile list density for master-detail. */
  density?: "desktop" | "mobile";
}>;

export function SettingsSectionNav(props: SettingsSectionNavProps) {
  const { t } = useRemasterI18n();
  const [sectionFilter, setSectionFilter] = useState("");
  const faceSections = useMemo(
    () => settingsSectionsForFace(SETTINGS_SECTIONS, {
      demoFace: props.demoFace === true,
    }),
    [props.demoFace],
  );
  const localizedFaceSections = useMemo(
    () => faceSections.map((section) => ({
      ...section,
      label: t(settingsSectionLabelKey(section.id)),
    })),
    [faceSections, t],
  );
  const visibleSections = useMemo(
    () => filterSettingsSections(localizedFaceSections, sectionFilter, {
      groupLabel: (groupId) => t(settingsGroupLabelKey(groupId)),
    }),
    [localizedFaceSections, sectionFilter, t],
  );
  const groupedSections = useMemo(
    () => groupSettingsSections(visibleSections).map(({ group, sections }) => ({
      group: {
        ...group,
        label: t(settingsGroupLabelKey(group.id)),
      },
      sections,
    })),
    [visibleSections, t],
  );

  useEffect(() => {
    if (visibleSections.length === 0) {
      return;
    }
    if (!visibleSections.some((section) => section.id === props.activeSection)) {
      props.onSectionChange(visibleSections[0]!.id);
    }
  }, [props.activeSection, props.onSectionChange, visibleSections]);

  const filterPlaceholder = t("settings.filter.placeholder");

  return (
    <div
      className={`settings-section-nav-wrap settings-section-nav-wrap--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-obscur-visual={`v4 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-settings-visual={SETTINGS_VISUAL_DONOR_WAVE3_STAMP}
      data-settings-catalog="full"
    >
      <SettingsSectionNavSurface
        groups={groupedSections}
        activeSection={props.activeSection}
        onSectionChange={props.onSectionChange}
        density={props.density ?? "desktop"}
        filterSlot={(
          <div className="auth-field settings-section-filter-field">
            <Label htmlFor="settings-section-filter" className="sr-only" data-testid="settings-section-filter-label">
              {t("settings.filter.label")}
            </Label>
            <Input
              id="settings-section-filter"
              data-testid="settings-section-filter"
              className="shadow-none ring-0 ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              value={sectionFilter}
              onChange={(event) => setSectionFilter(event.target.value)}
              placeholder={filterPlaceholder}
              spellCheck={false}
            />
            <span className="sr-only" data-testid="settings-section-filter-placeholder">
              {filterPlaceholder}
            </span>
            {sectionFilter.trim() ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                data-testid="settings-section-filter-clear"
                onClick={() => setSectionFilter("")}
              >
                {t("common.clear")}
              </Button>
            ) : null}
          </div>
        )}
        emptySlot={visibleSections.length === 0 ? (
          <p className="muted" data-testid="settings-section-filter-empty">
            No sections match this filter.
          </p>
        ) : null}
      />
    </div>
  );
}
