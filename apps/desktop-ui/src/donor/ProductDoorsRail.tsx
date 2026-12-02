/**
 * U7 — presentational product-doors rail buttons (shell/stack donor).
 * Props only · door panels stay parent-owned · ≠ Soft L3 invent · ≠ Continuity invent.
 * Parent owns the tablist wrapper / copy theater.
 */

import { Fragment } from "react";
import { Button } from "@dweb/ui-kit/button";

export type ProductDoorsRailDoorId =
  | "settings"
  | "home"
  | "trust"
  | "continuity"
  | "files"
  | "groups";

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
  const variant = props.variant ?? "shell";
  return (
    <Fragment>
      <span className="sr-only" data-u7-donor="true" data-testid="product-doors-rail-donor">
        Product doors rail
      </span>
      {props.doors.map((door) => (
        <Button
          key={door.id}
          id={`product-door-tab-${door.id}`}
          type="button"
          role="tab"
          aria-selected={props.activeDoor === door.id}
          aria-controls={`product-door-panel-${door.id}`}
          data-testid={`product-door-tab-${door.id}`}
          data-u7-donor="true"
          data-obscur-visual="v6"
          variant={props.activeDoor === door.id ? "primary" : "outline"}
          size="sm"
          className={variant === "shell" ? "product-doors-rail-btn" : undefined}
          onClick={() => props.onSelect(door.id)}
        >
          {variant === "shell" ? door.short : door.label}
        </Button>
      ))}
    </Fragment>
  );
}
