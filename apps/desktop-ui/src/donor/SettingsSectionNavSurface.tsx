/**
 * SVD1 / PB8V1 — Settings section nav chrome (grouped rows + glyphs).
 * Presentational only · ≠ Soft L3 invent · ≠ MainShell dump · ≠ Search rewrite.
 */

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import type {
  SettingsSectionDef,
  SettingsSectionGroupDef,
  SettingsSectionId,
} from "../settings/settings-section-catalog";
import { SettingsSectionGlyph } from "./SettingsSectionGlyph";

export type SettingsSectionNavGroup = Readonly<{
  group: SettingsSectionGroupDef;
  sections: ReadonlyArray<SettingsSectionDef>;
}>;

export type SettingsSectionNavSurfaceProps = Readonly<{
  groups: ReadonlyArray<SettingsSectionNavGroup>;
  activeSection: SettingsSectionId;
  onSectionChange: (id: SettingsSectionId) => void;
  filterSlot?: ReactNode;
  emptySlot?: ReactNode;
  className?: string;
  /** Narrow master-detail list density. */
  density?: "desktop" | "mobile";
}>;

export function SettingsSectionNavSurface(props: SettingsSectionNavSurfaceProps) {
  const density = props.density ?? "desktop";
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) {
      return;
    }
    const active = root.querySelector<HTMLElement>(
      '.settings-section-nav-item[data-active="true"], .settings-section-nav-item-active',
    );
    active?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [props.activeSection]);

  return (
    <div
      className={cn(
        "settings-section-nav-surface",
        "settings-section-nav-surface--sns1",
        "settings-section-nav-surface--pb8v1",
        density === "mobile" ? "settings-section-nav-surface-mobile" : null,
        props.className,
      )}
      data-testid="settings-section-nav-surface"
      data-obscur-visual={`svd1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-settings-visual-sns1="sns1"
      data-density={density}
    >
      {props.filterSlot}
      <div
        ref={scrollRef}
        className="settings-section-nav-scroll"
        data-testid="settings-section-nav-scroll"
      >
        <div
          className="settings-section-nav"
          role="tablist"
          aria-label="Settings sections"
          data-testid="settings-section-nav"
        >
          <span className="sr-only" data-testid="settings-section-nav-aria-label">
            Settings sections
          </span>
          {props.emptySlot}
          {props.groups.map(({ group, sections }) => (
            <div
              key={group.id}
              className="settings-section-group"
              data-testid={`settings-section-group-${group.id}`}
              data-group={group.id}
            >
              <p
                className="muted settings-section-group-label"
                data-testid={`settings-section-group-label-${group.id}`}
              >
                {group.label}
              </p>
              {sections.map((section) => {
                const active = props.activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-active={active ? "true" : "false"}
                    data-testid={`settings-section-tab-${section.id}`}
                    className={cn(
                      "settings-section-nav-item rounded-xl",
                      active ? "settings-section-nav-item-active" : null,
                    )}
                    onClick={() => props.onSectionChange(section.id)}
                  >
                    <span className="settings-section-nav-item-icon" aria-hidden="true">
                      <SettingsSectionGlyph sectionId={section.id} />
                    </span>
                    <span className="settings-section-nav-item-label">{section.label}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
