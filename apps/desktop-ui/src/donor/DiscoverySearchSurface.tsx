/**
 * Discovery Search Engine — NTP-style centered search composition.
 * Brand + one pill query · modes/sources demoted · a11y kept.
 * Wave 13 pb8v1 Search content densify · ≠ Soft L3 invent · ≠ plugin marketplace Pass.
 */

import type { FormEvent, KeyboardEvent, ReactNode } from "react";
import { useId, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { Input } from "@dweb/ui-kit/input";
import {
  DISCOVERY_SEARCH_ENGINE_WAVE1_STAMP,
  DISCOVERY_SEARCH_PLUGIN_HONESTY,
  DISCOVERY_SEARCH_PLUGINS,
  type DiscoverySearchPluginId,
} from "../discovery-search-engine-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  DISCOVERY_SURFACES,
  PRODUCT_FACES_WAVE1_STAMP,
  type DiscoverySurfaceId,
} from "../product-faces-wave1";

export type DiscoverySearchSurfaceProps = Readonly<{
  query: string;
  onQueryChange: (value: string) => void;
  surface: DiscoverySurfaceId;
  onSurfaceChange: (value: DiscoverySurfaceId) => void;
  plugins: ReadonlyArray<DiscoverySearchPluginId>;
  onPluginsChange: (next: ReadonlyArray<DiscoverySearchPluginId>) => void;
  onSearch: () => void;
  onClear?: () => void;
  busy?: boolean;
  phaseLabel?: string;
  resultCount?: number;
  hasResults?: boolean;
  /** Typeahead history dropdown under the query pill. */
  historySlot?: ReactNode;
  historyOpen?: boolean;
  onQueryFocus?: () => void;
  onQueryBlur?: () => void;
  /** Esc while history open — return true when collapse handled (Google-style). */
  onHistoryEscape?: () => boolean;
  children?: ReactNode;
  className?: string;
}>;

export function DiscoverySearchSurface(props: DiscoverySearchSurfaceProps) {
  const titleId = useId();
  const inputId = useId();
  const pluginsLegendId = useId();
  const resultsId = "discovery-results-region";
  const pluginSet = new Set(props.plugins);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const stageIdle = props.hasResults !== true && (props.resultCount === undefined);

  const togglePlugin = (id: DiscoverySearchPluginId): void => {
    if (pluginSet.has(id)) {
      const next = props.plugins.filter((row) => row !== id);
      props.onPluginsChange(next.length > 0 ? next : [id]);
      return;
    }
    props.onPluginsChange([...props.plugins, id]);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key !== "Escape") {
      return;
    }
    if (props.historyOpen === true && props.onHistoryEscape?.() === true) {
      event.preventDefault();
      return;
    }
    if (props.query.length > 0) {
      event.preventDefault();
      props.onQueryChange("");
      props.onClear?.();
    }
  };

  const onSubmit = (event: FormEvent): void => {
    event.preventDefault();
    props.onSearch();
  };

  return (
    <div
      className={cn(
        "discovery-search-surface discovery-search-engine",
        `discovery-search-surface--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        `discovery-search--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        stageIdle && "discovery-search-engine--idle",
        props.className,
      )}
      data-testid="discovery-search-surface"
      data-product-faces={PRODUCT_FACES_WAVE1_STAMP}
      data-discovery-engine={DISCOVERY_SEARCH_ENGINE_WAVE1_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-stage={stageIdle ? "idle" : "results"}
    >
      <a
        className="discovery-skip-results"
        href={`#${resultsId}`}
        data-testid="discovery-skip-results"
      >
        Skip to results
      </a>

      <div className="discovery-ntp-stage" data-testid="discovery-ntp-stage">
        <section
          className="discovery-ntp-hero"
          data-testid="discovery-hero-card"
          role="search"
          aria-labelledby={titleId}
          aria-busy={props.busy === true}
        >
          <p className="discovery-ntp-brand" data-testid="discovery-engine-eyebrow">
            Obscur
          </p>
          <h2 id={titleId} className="discovery-ntp-title" data-testid="discovery-hero-title">
            Search
          </h2>
          <p className="discovery-ntp-lede" data-testid="discovery-hero-lede">
            {stageIdle
              ? "Find people with OB2 or hex · search messages on this device."
              : "Local resolve · durable share codes for strangers."}
          </p>

          <form
            className="discovery-ntp-form"
            data-testid="discovery-search-form"
            aria-label="Discovery search"
            onSubmit={onSubmit}
          >
            <label className="sr-only" htmlFor={inputId} data-testid="discovery-search-label">
              Search query
            </label>
            <div className="discovery-ntp-query-wrap" data-testid="discovery-ntp-query-wrap">
              <div className="discovery-ntp-pill">
                <Input
                  id={inputId}
                  data-testid="discovery-search-query"
                  value={props.query}
                  disabled={props.busy}
                  placeholder="OB2, hex, friend code, or message text"
                  spellCheck={false}
                  autoComplete="off"
                  enterKeyHint="search"
                  aria-controls={resultsId}
                  aria-describedby="discovery-search-hints"
                  aria-autocomplete="list"
                  aria-expanded={props.historyOpen === true}
                  onChange={(event) => props.onQueryChange(event.target.value)}
                  onFocus={() => props.onQueryFocus?.()}
                  onBlur={() => props.onQueryBlur?.()}
                  onKeyDown={onKeyDown}
                />
                {props.query.length > 0 ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="discovery-ntp-clear"
                    data-testid="discovery-search-clear"
                    disabled={props.busy}
                    onClick={() => {
                      props.onQueryChange("");
                      props.onClear?.();
                    }}
                  >
                    Clear
                  </Button>
                ) : null}
                <Button
                  type="submit"
                  className="discovery-ntp-submit bg-gradient-primary"
                  data-testid="discovery-search-submit"
                  disabled={props.busy || props.query.trim().length === 0}
                >
                  {props.busy ? "…" : "Search"}
                </Button>
              </div>
              {props.historySlot ? (
                <div className="discovery-ntp-history" data-testid="discovery-ntp-history">
                  {props.historySlot}
                </div>
              ) : null}
            </div>
          </form>

          <div
            className="discovery-ntp-modes"
            role="tablist"
            aria-label="Discovery mode"
            data-testid="discovery-surface-pills"
          >
            {DISCOVERY_SURFACES.map((row) => {
              const active = props.surface === row.id;
              return (
                <button
                  key={row.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`discovery-surface-${row.id}`}
                  className={cn(
                    "discovery-ntp-mode",
                    active && "discovery-ntp-mode--active",
                  )}
                  onClick={() => props.onSurfaceChange(row.id)}
                >
                  {row.label}
                </button>
              );
            })}
          </div>

          <details
            className="discovery-ntp-sources"
            data-testid="discovery-source-plugins"
            open={sourcesOpen}
            onToggle={(event) => setSourcesOpen(event.currentTarget.open)}
          >
            <summary data-testid="discovery-source-plugins-legend">
              Local sources
              <span className="muted">
                {" · "}
                {props.plugins.join(" · ") || "none"}
              </span>
            </summary>
            <p
              className="muted discovery-plugin-honesty"
              id={pluginsLegendId}
              data-testid="discovery-plugin-honesty"
            >
              {DISCOVERY_SEARCH_PLUGIN_HONESTY}
            </p>
            <div
              className="discovery-ntp-source-list"
              role="group"
              aria-label="Toggle local sources"
            >
              {DISCOVERY_SEARCH_PLUGINS.map((plugin) => {
                const checked = pluginSet.has(plugin.id);
                return (
                  <label
                    key={plugin.id}
                    className={cn(
                      "discovery-ntp-source",
                      checked && "discovery-ntp-source--active",
                    )}
                    data-testid={`discovery-plugin-${plugin.id}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={props.busy}
                      aria-describedby={`discovery-plugin-desc-${plugin.id}`}
                      onChange={() => togglePlugin(plugin.id)}
                    />
                    <span className="discovery-plugin-label">{plugin.label}</span>
                    <span
                      id={`discovery-plugin-desc-${plugin.id}`}
                      className="sr-only"
                    >
                      {plugin.description}
                    </span>
                  </label>
                );
              })}
            </div>
          </details>

          <p
            id="discovery-search-hints"
            className="muted discovery-ntp-hint"
            data-testid="discovery-phase"
            data-results={typeof props.resultCount === "number" ? "true" : "false"}
          >
            {typeof props.resultCount === "number"
              ? `${props.resultCount} result${props.resultCount === 1 ? "" : "s"}`
              : (props.phaseLabel ?? "Enter to search · Esc clears")}
          </p>
        </section>
      </div>

      <div
        id={resultsId}
        className="discovery-results-region"
        data-testid="discovery-results-region"
        role="region"
        aria-label="Search results"
        aria-live="polite"
        aria-atomic="false"
        tabIndex={-1}
      >
        {props.children}
      </div>
    </div>
  );
}
