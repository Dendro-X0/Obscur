/**
 * Donor densify — list/grid layout switcher (pill · icon segmented).
 * Cue: beta.7 Network dashboard + Vault browser · ≠ Soft L3 invent · ≠ invent chrome.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type LayoutViewMode = "list" | "grid";

export type LayoutViewToggleProps = Readonly<{
  value: LayoutViewMode;
  onChange: (mode: LayoutViewMode) => void;
  /** Accessible name for the control group. */
  ariaLabel?: string;
  className?: string;
  /** Optional test-id prefix · default `layout-view`. */
  testIdPrefix?: string;
}>;

const IconList = (): ReactNode => (
  <svg
    viewBox="0 0 24 24"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="8" y1="6" x2="21" y2="6" />
    <line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" />
    <line x1="3" y1="12" x2="3.01" y2="12" />
    <line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
);

const IconGrid = (): ReactNode => (
  <svg
    viewBox="0 0 24 24"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);

export function LayoutViewToggle(props: LayoutViewToggleProps) {
  const prefix = (props.testIdPrefix ?? "layout-view").trim() || "layout-view";
  return (
    <div
      className={cn(
        "layout-view-toggle layout-view-toggle--pb8v1",
        props.className,
      )}
      role="group"
      aria-label={props.ariaLabel ?? "Layout view"}
      data-testid={`${prefix}-toggle`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <button
        type="button"
        className="layout-view-toggle-btn"
        data-testid={`${prefix}-list`}
        data-active={props.value === "list" ? "true" : "false"}
        aria-pressed={props.value === "list"}
        aria-label="List view"
        title="List view"
        onClick={() => props.onChange("list")}
      >
        <IconList />
      </button>
      <button
        type="button"
        className="layout-view-toggle-btn"
        data-testid={`${prefix}-grid`}
        data-active={props.value === "grid" ? "true" : "false"}
        aria-pressed={props.value === "grid"}
        aria-label="Grid view"
        title="Grid view"
        onClick={() => props.onChange("grid")}
      >
        <IconGrid />
      </button>
    </div>
  );
}
