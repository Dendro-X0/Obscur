import { useState, type ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { ProductDoorsRail } from "../donor";

/**
 * OB4 / PT1 / R1 / R2 / R13 / V5 / V6 — product doors: Trust · Groups · Files · Private home · Settings · Continuity.
 * R1 shell/rail mode: destinations beside chats · not a lab collage under the thread.
 * V5: door panel enter motion · cue-mine chrome retired.
 * V6: leftover-door polish · tab/panel a11y wiring.
 * Methods available ≠ Continuity Pass · Soft L3 paused · Trust = CRM not Nostr · Groups = honesty.
 */

export type ProductDoorId =
  | "settings"
  | "home"
  | "trust"
  | "continuity"
  | "files"
  | "groups";

export type ProductDoorsProps = Readonly<{
  settings: ReactNode;
  home: ReactNode;
  trust: ReactNode;
  continuity: ReactNode | null;
  /** R2 — Files / quarantine repository. */
  files?: ReactNode | null;
  /** R13 — Groups honesty (≠ Soft L3 Fixed · ≠ PWA dump). */
  groups?: ReactNode | null;
  /** Controlled door (e.g. empty-state CTA → Trust). `null` = chats mode · no door selected. */
  activeDoor?: ProductDoorId | null;
  onActiveDoorChange?: (door: ProductDoorId) => void;
  /**
   * R1 — `shell` = rail + panel (no “Product doors” lab header).
   * Default `stack` keeps legacy collage for contracts that still expect header copy.
   */
  variant?: "stack" | "shell";
  /** When false, only render the active panel (rail owned by parent). */
  showTabs?: boolean;
  /** When false, omit panel (parent shows chats instead). */
  showPanel?: boolean;
}>;

const DOORS: ReadonlyArray<Readonly<{ id: ProductDoorId; label: string; short: string }>> = [
  { id: "trust", label: "Trust", short: "Trust" },
  { id: "groups", label: "Groups", short: "Groups" },
  { id: "files", label: "Files", short: "Files" },
  { id: "home", label: "Private home", short: "Home" },
  { id: "settings", label: "Settings", short: "Settings" },
  { id: "continuity", label: "Continuity", short: "Continuity" },
];

export function ProductDoors(props: ProductDoorsProps) {
  const [uncontrolled, setUncontrolled] = useState<ProductDoorId>("settings");
  const controlled = props.activeDoor !== undefined;
  const active = controlled ? props.activeDoor : uncontrolled;
  const variant = props.variant ?? "stack";
  const showTabs = props.showTabs !== false;
  const showPanel = props.showPanel !== false && active !== null;

  const setActive = (door: ProductDoorId) => {
    if (!controlled) {
      setUncontrolled(door);
    }
    props.onActiveDoorChange?.(door);
  };

  const available = DOORS.filter((door) => {
    if (door.id === "continuity") {
      return props.continuity !== null;
    }
    if (door.id === "files") {
      return props.files != null;
    }
    if (door.id === "groups") {
      return props.groups != null;
    }
    return true;
  });

  const tabs = showTabs ? (
    <div
      className={cn(
        variant === "shell" ? "product-doors-rail" : "product-doors-tabs",
      )}
      role="tablist"
      aria-label="Product doors"
      data-testid="product-doors-tablist"
    >
      <span className="sr-only" data-testid="product-doors-tablist-aria-label">
        Product doors
      </span>
      <ProductDoorsRail
        doors={available}
        activeDoor={active ?? null}
        onSelect={setActive}
        variant={variant}
      />
    </div>
  ) : null;

  const panelId = active !== null ? `product-door-panel-${active}` : undefined;
  const tabId = active !== null ? `product-door-tab-${active}` : undefined;

  const panel = showPanel && active !== null ? (
    <div
      key={active}
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      className={cn("product-doors-panel", "obscur-door-enter")}
      data-testid={`product-door-panel-${active}`}
      data-obscur-visual="v6"
    >
      {active === "settings" ? props.settings : null}
      {active === "home" ? props.home : null}
      {active === "trust" ? props.trust : null}
      {active === "groups" ? props.groups : null}
      {active === "files" ? props.files : null}
      {active === "continuity" ? props.continuity : null}
    </div>
  ) : null;

  return (
    <section
      className={cn(
        "product-doors",
        variant === "shell" && "product-doors-shell",
      )}
      data-testid="product-doors"
      data-obscur-visual="v6"
      data-variant={variant}
    >
      {variant === "stack" ? (
        <header className="product-doors-header">
          <h2 data-testid="product-doors-title">Product doors</h2>
          <p className="lede" data-testid="product-doors-lede">
            Trust, Groups, Files, Home, Settings, and Continuity — everyday doors for this device.
          </p>
        </header>
      ) : null}
      {tabs}
      {panel}
    </section>
  );
}
