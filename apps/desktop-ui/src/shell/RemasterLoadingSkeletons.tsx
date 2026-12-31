/**
 * HFR15 / SKL1 / pb8v1 — remaster loading skeletons (ui-kit + vault / door / messenger).
 * Style extract from approved wait states · ≠ MainShell dump · ≠ Soft L3 invent · ≠ Pass invent.
 */

import {
  Skeleton,
  SkeletonChatList,
  SkeletonMessageList,
} from "@dweb/ui-kit/skeleton";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

const SKL1_VISUAL = `hfr15 skl1 ${PRE_BETA8_VISUAL_PORT_STAMP}` as const;

export type RemasterChatListSkeletonProps = Readonly<{
  count?: number;
  className?: string;
}>;

export function RemasterChatListSkeleton(props: RemasterChatListSkeletonProps) {
  return (
    <div
      className={cn(
        "remaster-skeleton-surface",
        `remaster-skeleton-surface--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        props.className,
      )}
      data-testid="remaster-chat-list-skeleton"
      data-obscur-visual={SKL1_VISUAL}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      aria-busy="true"
      aria-label="Loading conversations"
    >
      <SkeletonChatList count={props.count ?? 6} />
    </div>
  );
}

export type RemasterThreadSkeletonProps = Readonly<{
  count?: number;
  className?: string;
}>;

export function RemasterThreadSkeleton(props: RemasterThreadSkeletonProps) {
  return (
    <div
      className={cn(
        "remaster-skeleton-surface",
        `remaster-skeleton-surface--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        props.className,
      )}
      data-testid="remaster-thread-skeleton"
      data-obscur-visual={SKL1_VISUAL}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      aria-busy="true"
      aria-label="Loading messages"
    >
      <SkeletonMessageList count={props.count ?? 7} />
    </div>
  );
}

export type RemasterVaultGridSkeletonProps = Readonly<{
  count?: number;
  className?: string;
}>;

export function RemasterVaultGridSkeleton(props: RemasterVaultGridSkeletonProps) {
  const count = props.count ?? 8;
  return (
    <div
      className={cn(
        "remaster-vault-grid-skeleton",
        `remaster-vault-grid-skeleton--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        props.className,
      )}
      data-testid="remaster-vault-grid-skeleton"
      data-obscur-visual={SKL1_VISUAL}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      aria-busy="true"
      aria-label="Loading files"
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="remaster-vault-grid-skeleton-tile">
          <Skeleton className="remaster-vault-grid-skeleton-thumb obscur-skeleton-shimmer h-full w-full rounded-xl" />
          <Skeleton className="obscur-skeleton-shimmer mt-2 h-3 w-3/4" />
        </div>
      ))}
    </div>
  );
}

export type RemasterDoorPanelSkeletonProps = Readonly<{
  className?: string;
  testId?: string;
  label?: string;
}>;

/** SKL1 — Settings / Network / Continuity / Groups door wait (≠ orbit-only invent). */
export function RemasterDoorPanelSkeleton(props: RemasterDoorPanelSkeletonProps) {
  const label = (props.label ?? "Loading door").trim() || "Loading door";
  return (
    <div
      className={cn(
        "remaster-door-panel-skeleton remaster-skeleton-surface product-door-suspense",
        `remaster-door-panel-skeleton--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        `remaster-skeleton-surface--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        props.className,
      )}
      data-testid={props.testId ?? "remaster-door-panel-skeleton"}
      data-obscur-visual={SKL1_VISUAL}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="status"
      aria-busy="true"
      aria-label={label}
    >
      <Skeleton className="remaster-door-panel-skeleton-title h-6 w-44" />
      <Skeleton className="remaster-door-panel-skeleton-lede mt-2 h-4 w-3/4" />
      <div className="remaster-door-panel-skeleton-rows mt-5 space-y-3">
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className="remaster-door-panel-skeleton-row">
            <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-2/5" />
              <Skeleton className="h-3 w-4/5" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}

export type RemasterSettingsPanelSkeletonProps = Readonly<{
  className?: string;
  testId?: string;
  label?: string;
}>;

const SETTINGS_NAV_GROUP_COUNTS = [4, 1, 4] as const;

/**
 * SSK1 — Settings stage wait face (screenshot reference).
 * Live-nav + stage skeleton cue: title/lede · preference rows + pills · two large blocks.
 * Suspense still paints a quiet nav column so the two-pane shell holds · ≠ Pass invent · ≠ Soft L3 invent.
 */
export function RemasterSettingsPanelSkeleton(props: RemasterSettingsPanelSkeletonProps) {
  const label = (props.label ?? "Loading settings").trim() || "Loading settings";
  return (
    <div
      className={cn(
        "remaster-settings-panel-skeleton remaster-skeleton-surface product-door-suspense settings-composition-center",
        `remaster-settings-panel-skeleton--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        `remaster-skeleton-surface--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        props.className,
      )}
      data-testid={props.testId ?? "remaster-settings-panel-skeleton"}
      data-obscur-visual={`${SKL1_VISUAL} ssk1`}
      data-ssk1="ssk1"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="status"
      aria-busy="true"
      aria-label={label}
    >
      <aside className="remaster-settings-panel-skeleton-nav" aria-hidden="true">
        <Skeleton className="remaster-settings-panel-skeleton-search obscur-skeleton-shimmer" />
        {SETTINGS_NAV_GROUP_COUNTS.map((count, groupIndex) => (
          <div key={`nav-group-${groupIndex}`} className="remaster-settings-panel-skeleton-nav-group">
            <Skeleton className="remaster-settings-panel-skeleton-nav-label obscur-skeleton-shimmer" />
            {Array.from({ length: count }, (_, index) => (
              <div
                key={`nav-row-${groupIndex}-${index}`}
                className={cn(
                  "remaster-settings-panel-skeleton-nav-row",
                  groupIndex === 0 && index === 0 && "remaster-settings-panel-skeleton-nav-row--active",
                )}
              >
                <Skeleton className="remaster-settings-panel-skeleton-nav-icon obscur-skeleton-shimmer" />
                <Skeleton className="remaster-settings-panel-skeleton-nav-text obscur-skeleton-shimmer" />
              </div>
            ))}
          </div>
        ))}
      </aside>

      <div className="remaster-settings-panel-skeleton-stage" aria-hidden="true">
        <div className="remaster-settings-panel-skeleton-header">
          <Skeleton className="remaster-settings-panel-skeleton-title obscur-skeleton-shimmer" />
          <Skeleton className="remaster-settings-panel-skeleton-lede obscur-skeleton-shimmer" />
        </div>

        <div className="remaster-settings-panel-skeleton-pref-card">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={`pref-${index}`} className="remaster-settings-panel-skeleton-pref-row">
              <div className="remaster-settings-panel-skeleton-pref-copy">
                <Skeleton className="remaster-settings-panel-skeleton-pref-label obscur-skeleton-shimmer" />
                <Skeleton className="remaster-settings-panel-skeleton-pref-helper obscur-skeleton-shimmer" />
              </div>
              <Skeleton className="remaster-settings-panel-skeleton-toggle obscur-skeleton-shimmer shrink-0" />
            </div>
          ))}
        </div>

        <div className="remaster-settings-panel-skeleton-blocks">
          <Skeleton className="remaster-settings-panel-skeleton-block obscur-skeleton-shimmer block" />
          <Skeleton className="remaster-settings-panel-skeleton-block obscur-skeleton-shimmer block" />
        </div>
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}

export type RemasterPanelSuspenseSkeletonProps = Readonly<{
  className?: string;
  testId?: string;
  label?: string;
}>;

/** SKL1 — thread / overlay panel wait inside PrivateTrustHome Suspense. */
export function RemasterPanelSuspenseSkeleton(props: RemasterPanelSuspenseSkeletonProps) {
  const label = (props.label ?? "Loading").trim() || "Loading";
  return (
    <div
      className={cn(
        "remaster-panel-suspense-skeleton remaster-skeleton-surface pth-panel-suspense",
        `remaster-panel-suspense-skeleton--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        `remaster-skeleton-surface--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        props.className,
      )}
      data-testid={props.testId ?? "remaster-panel-suspense-skeleton"}
      data-obscur-visual={SKL1_VISUAL}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="status"
      aria-busy="true"
      aria-label={label}
    >
      <RemasterThreadSkeleton count={5} className="remaster-panel-suspense-skeleton-thread" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
