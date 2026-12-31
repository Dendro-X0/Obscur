/**
 * Network visual-donor Wave 1 / NWP1 / PB8V1 — pre-beta.8 Network directory chrome.
 * Donor: v2.0.0-beta.7 network-dashboard (top search + actions · directory tabs pane).
 * Props only · ≠ Soft L3 invent · ≠ invent contacts · ≠ features-path import · ≠ shell dump.
 */

import type { ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { Input } from "@dweb/ui-kit/input";
import { NETWORK_POLISH_WAVE1_STAMP } from "../network-polish-wave1";
import type { NetworkDirectoryScopeId } from "../network-visual-donor-wave1";
import { NETWORK_VISUAL_DONOR_WAVE1_STAMP } from "../network-visual-donor-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { LayoutViewToggle, type LayoutViewMode } from "./LayoutViewToggle";

export type NetworkDirectoryScope = Readonly<{
  id: NetworkDirectoryScopeId;
  label: string;
  count?: number;
}>;

export type NetworkDirectoryChromeSurfaceProps = Readonly<{
  scopes: ReadonlyArray<NetworkDirectoryScope>;
  activeScopeId: NetworkDirectoryScopeId;
  onScopeChange: (id: NetworkDirectoryScopeId) => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  onAdd: () => void;
  onShareMe?: () => void;
  onCreateGroup: () => void;
  onJoin: () => void;
  addDisabled?: boolean;
  shareMeDisabled?: boolean;
  createGroupDisabled?: boolean;
  joinDisabled?: boolean;
  /**
   * Scope-aware CTA weight · people lead with Add · groups lead with Create.
   * Default: weight from activeScopeId when omitted.
   */
  actionFocus?: "people" | "groups" | "neutral";
  /** List/grid layout for Connections stage (donor densify). */
  viewMode?: LayoutViewMode;
  onViewModeChange?: (mode: LayoutViewMode) => void;
  children: ReactNode;
  className?: string;
}>;

const IconSearch = (): ReactNode => (
  <svg viewBox="0 0 24 24" className="network-directory-search-icon" aria-hidden="true">
    <circle
      cx="11"
      cy="11"
      r="7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <path
      d="M20 20l-3.5-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

export function NetworkDirectoryChromeSurface(
  props: NetworkDirectoryChromeSurfaceProps,
) {
  const actionFocus = props.actionFocus
    ?? (props.activeScopeId === "groups"
      ? "groups"
      : props.activeScopeId === "people"
        || props.activeScopeId === "invitations"
        || props.activeScopeId === "blocked"
        ? "people"
        : "neutral");
  const groupsFocus = actionFocus === "groups";
  const peopleFocus = actionFocus === "people";

  return (
    <div
      className={cn(
        "network-directory-chrome network-directory-chrome--nwp1 network-directory-chrome--pb8v1 flex h-full min-h-[min(72vh,44rem)] w-full min-w-0 flex-col",
        props.className,
      )}
      data-testid="network-directory-chrome"
      data-network-visual={NETWORK_VISUAL_DONOR_WAVE1_STAMP}
      data-obscur-visual={`${NETWORK_VISUAL_DONOR_WAVE1_STAMP} ${NETWORK_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-nwp1={NETWORK_POLISH_WAVE1_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-action-focus={actionFocus}
    >
      {/* Donor top action header · search row + horizontal CTAs */}
      <header
        className="network-directory-toolbar"
        data-testid="network-directory-toolbar"
      >
        <div
          className="network-directory-search-row"
          data-testid="network-directory-search-row"
        >
          <div className="network-directory-search">
            <span className="network-directory-search-icon-wrap" aria-hidden="true">
              <IconSearch />
            </span>
            <Input
              id="network-directory-search"
              data-testid="network-directory-search"
              value={props.searchValue}
              onChange={(event) => props.onSearchChange(event.target.value)}
              placeholder={props.searchPlaceholder ?? "Search network…"}
              spellCheck={false}
              className="network-directory-search-input w-full rounded-xl border-border/70 bg-card/70 font-medium"
            />
          </div>
          {props.onViewModeChange ? (
            <LayoutViewToggle
              className="network-directory-view-toggle"
              ariaLabel="Network layout"
              testIdPrefix="network-view"
              value={props.viewMode ?? "list"}
              onChange={props.onViewModeChange}
            />
          ) : null}
        </div>

        <div
          className="network-directory-actions"
          data-testid="network-directory-actions"
          data-action-focus={actionFocus}
        >
          <Button
            type="button"
            size="sm"
            data-testid="network-action-add"
            disabled={props.addDisabled}
            onClick={() => props.onAdd()}
            variant={peopleFocus ? undefined : "outline"}
            className={cn(
              "network-action-add shrink-0 rounded-xl font-bold",
              peopleFocus
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20 hover:bg-emerald-500"
                : "border border-border/70 bg-card",
            )}
          >
            + Add
          </Button>
          {props.onShareMe && !groupsFocus ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="network-action-share-me"
              disabled={props.shareMeDisabled}
              onClick={props.onShareMe}
              className="shrink-0 rounded-xl border border-border/70 bg-card font-bold"
            >
              Share me
            </Button>
          ) : null}
          <Button
            type="button"
            size="sm"
            data-testid="network-action-create-group"
            disabled={props.createGroupDisabled}
            onClick={props.onCreateGroup}
            variant={groupsFocus ? undefined : "outline"}
            className={cn(
              "shrink-0 rounded-xl font-bold",
              groupsFocus
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20 hover:bg-emerald-500"
                : "border border-border/70 bg-card",
            )}
          >
            Create Group
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="network-action-join"
            disabled={props.joinDisabled}
            onClick={props.onJoin}
            className="shrink-0 rounded-xl border border-border/70 bg-card font-bold"
          >
            Join
          </Button>
        </div>
      </header>

      <div
        className="network-directory-body"
        data-testid="network-directory-body"
      >
        <aside
          className="network-directory-pane"
          data-testid="network-directory-pane"
          aria-label="Network directory"
        >
          <div className="network-directory-heading" data-testid="network-directory-heading">
            <span className="network-directory-heading-dot" aria-hidden="true" />
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Directory</h2>
          </div>

          <nav
            className="network-directory-nav"
            data-testid="network-directory-nav"
            aria-label="Network sections"
            role="tablist"
          >
            {props.scopes.map((scope) => {
              const active = props.activeScopeId === scope.id;
              return (
                <button
                  key={scope.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-active={active ? "true" : "false"}
                  data-testid={`network-scope-${scope.id}`}
                  className={cn(
                    "network-directory-tab",
                    active && "network-directory-tab--active",
                  )}
                  onClick={() => props.onScopeChange(scope.id)}
                >
                  <span className="network-directory-tab-label">{scope.label}</span>
                  {typeof scope.count === "number" ? (
                    <span className="network-directory-tab-count">{scope.count}</span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </aside>

        <div
          className="network-directory-stage min-w-0 flex-1"
          data-testid="network-directory-stage"
          role="tabpanel"
        >
          {props.children}
        </div>
      </div>
    </div>
  );
}
