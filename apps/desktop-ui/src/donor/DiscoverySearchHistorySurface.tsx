/**
 * Discovery search history — typeahead dropdown under the query pill.
 * Hidden until typing · deletable · device-local.
 * Wave 13 pb8v1 densify · ≠ Soft L3 invent · ≠ relay suggest Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import type { DiscoverySearchHistoryEntry } from "../discovery/discovery-search-history";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type DiscoverySearchHistorySurfaceProps = Readonly<{
  entries: ReadonlyArray<DiscoverySearchHistoryEntry>;
  /** When false, render nothing (default closed). */
  open?: boolean;
  onSelect: (query: string) => void;
  onRemove: (query: string) => void;
  onClearAll?: () => void;
  disabled?: boolean;
  className?: string;
}>;

export function DiscoverySearchHistorySurface(props: DiscoverySearchHistorySurfaceProps) {
  const disabled = props.disabled === true;
  const open = props.open === true;
  const entries = props.entries;
  if (!open || entries.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "discovery-search-history",
        `discovery-search-history--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        props.className,
      )}
      data-testid="discovery-search-history"
      data-u9-donor="true"
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="listbox"
      aria-label="Search history"
    >
      <ul
        className="discovery-search-history-list"
        data-testid="discovery-search-history-list"
        role="presentation"
      >
        {entries.map((row) => (
          <li
            key={`${row.query}-${row.atUnixMs}`}
            className="discovery-search-history-row"
            data-testid="discovery-search-history-row"
            role="option"
          >
            <button
              type="button"
              className="discovery-search-history-query"
              data-testid="discovery-search-history-select"
              disabled={disabled}
              onMouseDown={(event) => {
                // Keep focus on the query field; avoid blur-before-click.
                event.preventDefault();
              }}
              onClick={() => {
                props.onSelect(row.query);
              }}
            >
              {row.query}
            </button>
            <button
              type="button"
              className="discovery-search-history-delete"
              data-testid="discovery-search-history-delete"
              disabled={disabled}
              aria-label={`Remove ${row.query} from history`}
              title="Remove"
              onMouseDown={(event) => {
                event.preventDefault();
              }}
              onClick={() => {
                props.onRemove(row.query);
              }}
            >
              <svg
                aria-hidden="true"
                className="discovery-search-history-delete-icon"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                focusable="false"
              >
                <path
                  d="M6.4 6.4 17.6 17.6M17.6 6.4 6.4 17.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.15"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      {props.onClearAll ? (
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="discovery-search-history-clear"
          data-testid="discovery-search-history-clear"
          disabled={disabled}
          onMouseDown={(event) => {
            event.preventDefault();
          }}
          onClick={() => {
            props.onClearAll?.();
          }}
        >
          Clear history
        </Button>
      ) : null}
    </div>
  );
}
