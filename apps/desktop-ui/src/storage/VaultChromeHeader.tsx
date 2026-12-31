/**
 * FFW1 / FFW3 — Vault product chrome (Secure Upload · kind chips · location honesty).
 * Donor densify: lock hero · type chips · segmented scopes · quiet stranger face.
 * ≠ AV Pass · ≠ Soft L3 invent.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { LayoutViewToggle } from "../donor/LayoutViewToggle";
import { FILES_FACES_WAVE1_STAMP } from "../files-faces-wave1";
import {
  FILES_FACES_WAVE3_STAMP,
  type VaultBrowserViewMode,
} from "../files-faces-wave3";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  VAULT_LOCATION_SCOPES,
  VAULT_MEDIA_KIND_CHIPS,
  type VaultMediaKindFilter,
  type VaultMediaKind,
} from "./vault-media-kind";

export type VaultChromeHeaderProps = Readonly<{
  counts: Readonly<Record<VaultMediaKindFilter, number>>;
  activeKind: VaultMediaKindFilter;
  onKindChange: (kind: VaultMediaKindFilter) => void;
  locationScope?: "all" | "local" | "remote" | "favorites" | "removed";
  onLocationChange?: (scope: "all" | "local" | "remote" | "favorites" | "removed") => void;
  onSecureUpload: () => void;
  onRefresh?: () => void;
  busy?: boolean;
  uploadLabel?: string;
  viewMode?: VaultBrowserViewMode;
  onViewModeChange?: (mode: VaultBrowserViewMode) => void;
  fileCount?: number;
}>;

const kindCount = (
  counts: VaultChromeHeaderProps["counts"],
  id: VaultMediaKind | "all",
): number => counts[id] ?? 0;

export function VaultChromeHeader(props: VaultChromeHeaderProps) {
  const location = props.locationScope ?? "all";
  const viewMode = props.viewMode ?? "grid";
  const fileCount = props.fileCount ?? props.counts.all;
  const hasFiles = fileCount > 0;

  return (
    <header
      className={cn(
        "vault-chrome vault-chrome--ffw1 vault-chrome--ffw3 vault-chrome--pb8v1",
        "rounded-[20px] border border-border/60 bg-card/45 p-4 backdrop-blur-xl",
      )}
      data-testid="vault-chrome"
      data-files-faces={`${FILES_FACES_WAVE1_STAMP} ${FILES_FACES_WAVE3_STAMP}`}
      data-obscur-visual={`${FILES_FACES_WAVE3_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-empty={hasFiles ? "false" : "true"}
    >
      <div className="vault-chrome-title-row">
        <div className="vault-chrome-brand">
          <div className="vault-chrome-lock" aria-hidden data-testid="vault-chrome-lock">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </div>
          <div>
            <p className="vault-chrome-crumb" data-testid="vault-chrome-crumb">
              My files
            </p>
            <h2 data-testid="vault-chrome-title">Vault</h2>
            <p className="vault-chrome-subtitle" data-testid="vault-chrome-subtitle">
              Encrypted local catalog · preview via sandboxed quarantine
            </p>
          </div>
        </div>
        <div className="vault-chrome-actions">
          {props.onViewModeChange && hasFiles ? (
            <LayoutViewToggle
              className="vault-chrome-view-toggle"
              ariaLabel="Vault view"
              testIdPrefix="vault-view"
              value={viewMode}
              onChange={(mode) => props.onViewModeChange?.(mode)}
            />
          ) : null}
          <Button
            type="button"
            data-testid="vault-secure-upload"
            disabled={props.busy}
            onClick={props.onSecureUpload}
          >
            {props.uploadLabel ?? "Secure Upload"}
          </Button>
          {props.onRefresh ? (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="vault-chrome-icon-btn"
              data-testid="vault-chrome-refresh"
              disabled={props.busy}
              aria-label="Refresh Vault"
              onClick={props.onRefresh}
            >
              Refresh
            </Button>
          ) : null}
        </div>
      </div>

      {hasFiles ? (
        <div className="vault-chrome-kind-row" data-testid="vault-chrome-kind-row" role="group">
          {VAULT_MEDIA_KIND_CHIPS.map((chip) => {
            const count = kindCount(props.counts, chip.id);
            return (
              <button
                key={chip.id}
                type="button"
                className="vault-chrome-kind-chip"
                data-testid={`vault-kind-chip-${chip.id}`}
                data-active={props.activeKind === chip.id ? "true" : "false"}
                aria-label={`${chip.label} ${count}`}
                onClick={() => props.onKindChange(
                  props.activeKind === chip.id ? "all" : chip.id,
                )}
              >
                {chip.label}
                {" "}
                <span className="vault-chrome-kind-count">{count}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="sr-only" data-testid="vault-chrome-kind-row" role="group">
          {VAULT_MEDIA_KIND_CHIPS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              data-testid={`vault-kind-chip-${chip.id}`}
              data-active={props.activeKind === chip.id ? "true" : "false"}
              onClick={() => props.onKindChange(
                props.activeKind === chip.id ? "all" : chip.id,
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      <details
        className="vault-chrome-filters"
        data-testid="vault-chrome-filters"
        open={hasFiles}
      >
        <summary data-testid="vault-chrome-filters-summary">
          {hasFiles ? "Filters · local sandbox" : "Local sandbox only"}
        </summary>
        <div
          className="vault-chrome-location-row"
          data-testid="vault-chrome-location-row"
          role="tablist"
        >
          {VAULT_LOCATION_SCOPES.map((scope) => (
            <button
              key={scope.id}
              type="button"
              className="vault-chrome-location-pill"
              data-testid={`vault-location-${scope.id}`}
              data-active={location === scope.id ? "true" : "false"}
              disabled={scope.id !== "all" && scope.id !== "local"}
              title={
                scope.id === "all" || scope.id === "local"
                  ? undefined
                  : "Remote / favorites / removed catalog Pass not claimed"
              }
              onClick={() => props.onLocationChange?.(scope.id)}
            >
              {scope.label}
              {scope.id === "all" || scope.id === "local" ? ` (${props.counts.all})` : " (0)"}
            </button>
          ))}
        </div>
        <p className="sr-only vault-chrome-honesty" data-testid="vault-chrome-honesty">
          Preview via sandboxed quarantine · remote catalog Pass not claimed · Soft L3 invent not claimed · AV Pass not claimed
        </p>
      </details>
    </header>
  );
}
