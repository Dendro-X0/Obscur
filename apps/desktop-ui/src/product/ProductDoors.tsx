import { useMemo, useState, type ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { ProductDoorsRail } from "../donor";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

/**
 * OB4 / PT1 / R1 / R2 / R13 / V5 / V6 / NVD1 / PFW1 — product doors rail.
 * Network · Discovery · Files · Settings.
 * Private home + Continuity host in Settings (rail doors retired).
 */

export type ProductDoorId =
  | "settings"
  | "network"
  | "search"
  | "files"
  /** @deprecated Open Settings → Private home instead. */
  | "home"
  /** @deprecated Open Settings → Continuity instead. */
  | "continuity";

export type ProductDoorsProps = Readonly<{
  settings: ReactNode;
  network: ReactNode;
  /** PFW1 — Discovery / global search. */
  search?: ReactNode | null;
  files?: ReactNode | null;
  /** @deprecated Ignored — Continuity lives in Settings. */
  home?: ReactNode;
  /** @deprecated Ignored — Continuity lives in Settings. */
  continuity?: ReactNode | null;
  activeDoor?: ProductDoorId | null;
  onActiveDoorChange?: (door: ProductDoorId) => void;
  variant?: "stack" | "shell";
  showTabs?: boolean;
  showPanel?: boolean;
}>;

const DOOR_IDS: ReadonlyArray<Exclude<ProductDoorId, "home" | "continuity">> = [
  "network",
  "search",
  "files",
  "settings",
];

export function ProductDoors(props: ProductDoorsProps) {
  const { t } = useRemasterI18n();
  const [uncontrolled, setUncontrolled] = useState<ProductDoorId>("settings");
  const controlled = props.activeDoor !== undefined;
  const rawActive = controlled ? props.activeDoor : uncontrolled;
  /** Former Home/Continuity doors remapped into Settings panel. */
  const active: ProductDoorId | null =
    rawActive === "home" || rawActive === "continuity" ? "settings" : (rawActive ?? null);
  const variant = props.variant ?? "stack";
  const showTabs = props.showTabs !== false;
  const showPanel = props.showPanel !== false && active !== null;

  const doors = useMemo(
    () => DOOR_IDS.map((id) => {
      if (id === "search") {
        return { id, label: t("doors.search"), short: t("doors.search") };
      }
      return { id, label: t(`doors.${id}`), short: t(`doors.${id}`) };
    }),
    [t],
  );

  const setActive = (door: ProductDoorId) => {
    if (!controlled) {
      setUncontrolled(door);
    }
    props.onActiveDoorChange?.(door);
  };

  const available = doors.filter((door) => {
    if (door.id === "files") {
      return props.files != null;
    }
    if (door.id === "network") {
      return props.network != null;
    }
    if (door.id === "search") {
      return props.search != null;
    }
    return true;
  });

  const tabs = showTabs ? (
    <div
      className={cn(
        variant === "shell" ? "product-doors-rail" : "product-doors-tabs",
      )}
      role="tablist"
      aria-label={t("doors.rail.aria")}
      data-testid="product-doors-tablist"
    >
      <span className="sr-only" data-testid="product-doors-tablist-aria-label">
        {t("doors.rail.aria")}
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
      className={cn(
        "product-doors-panel",
        `product-doors-panel--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        "obscur-door-enter",
      )}
      data-testid={`product-door-panel-${active}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`v6 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      {active === "settings" ? props.settings : null}
      {active === "network" ? props.network : null}
      {active === "search" ? props.search : null}
      {active === "files" ? props.files : null}
    </div>
  ) : null;

  return (
    <section
      className={cn(
        "product-doors",
        `product-doors--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        variant === "shell" && "product-doors-shell",
      )}
      data-testid="product-doors"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`v6 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-variant={variant}
      data-settings-hosts="home-continuity"
    >
      {variant === "stack" ? (
        <header className="product-doors-header">
          <h2 data-testid="product-doors-title">{t("doors.stack.title")}</h2>
          <p className="lede" data-testid="product-doors-lede">
            {t("doors.stack.lede")}
          </p>
        </header>
      ) : null}
      {tabs}
      {panel}
    </section>
  );
}
