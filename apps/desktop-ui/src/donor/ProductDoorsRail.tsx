/**
 * U7 / HFR9 / PB8V1 — presentational product-doors rail (beta.7 app-shell icon rail).
 * Props only · door panels stay parent-owned · Search door kept as-is · ≠ Soft L3 invent.
 */

import { Fragment } from "react";
import { Button } from "@dweb/ui-kit/button";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { ShellNavIcon } from "./ShellNavIcon";

export type ProductDoorsRailDoorId =
  | "settings"
  | "home"
  | "network"
  | "search"
  | "continuity"
  | "files";

export type ProductDoorsRailDoor = Readonly<{
  id: ProductDoorsRailDoorId;
  label: string;
  short: string;
}>;

export type ProductDoorsRailProps = Readonly<{
  doors: ReadonlyArray<ProductDoorsRailDoor>;
  activeDoor: ProductDoorsRailDoorId | null;
  onSelect: (id: ProductDoorsRailDoorId) => void;
  variant?: "stack" | "shell";
}>;

export function ProductDoorsRail(props: ProductDoorsRailProps) {
  const { t } = useRemasterI18n();
  const variant = props.variant ?? "shell";
  return (
    <Fragment>
      <span
        className="sr-only"
        data-u7-donor="true"
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-testid="product-doors-rail-donor"
      >
        {t("doors.rail.sr")}
      </span>
      {props.doors.map((door) => (
        <Button
          key={door.id}
          id={`product-door-tab-${door.id}`}
          type="button"
          role="tab"
          aria-selected={props.activeDoor === door.id}
          aria-controls={`product-door-panel-${door.id}`}
          aria-label={door.label}
          title={door.label}
          data-testid={`product-door-tab-${door.id}`}
          data-u7-donor="true"
          data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
          data-obscur-visual={variant === "shell" ? `hfr9 ${PRE_BETA8_VISUAL_PORT_STAMP}` : "v6"}
          variant={props.activeDoor === door.id ? "primary" : "ghost"}
          size={variant === "shell" ? "icon" : "sm"}
          className={variant === "shell"
            ? "product-doors-rail-btn shell-nav-rail-btn shell-nav-rail-btn--pb8v1"
            : undefined}
          onClick={() => props.onSelect(door.id)}
        >
          {variant === "shell" ? (
            <>
              <ShellNavIcon id={door.id} />
              <span className="sr-only">{door.short}</span>
            </>
          ) : (
            door.label
          )}
        </Button>
      ))}
    </Fragment>
  );
}
