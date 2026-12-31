import { useState, type FormEvent } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { MessageSearchHitsList } from "../donor";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { SEARCH_JUMP_POLISH_WAVE1_STAMP } from "../search-jump-polish-wave1";
import type { MessageSearchHit, MessageSearchPorts } from "./message-search-ports";

/**
 * R50 / V4 / SJ1 / T13 / Wave 13 — shared message search panel (chats + settings).
 * Soft L3 / Continuity invent not claimed · FTS/lab substring only · ≠ cloud search Pass.
 * pb8v1 densify · SJ1 denser hits · EmptyState · invent laundry demoted.
 */

export type MessageSearchPanelProps = Readonly<{
  ports: MessageSearchPorts;
  /** Prefix for testids · e.g. `chats` → `chats-message-search`. */
  testIdPrefix: string;
  title?: string;
  honesty?: string;
  onOpenHit?: (hit: MessageSearchHit) => void;
}>;

const shortScope = (scopeId: string): string => {
  const trimmed = scopeId.trim();
  if (trimmed.length <= 16) {
    return trimmed || "—";
  }
  return `${trimmed.slice(0, 12)}…`;
};

export function MessageSearchPanel(props: MessageSearchPanelProps) {
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<ReadonlyArray<MessageSearchHit>>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [searched, setSearched] = useState(false);
  const prefix = props.testIdPrefix.trim() || "message";

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setHits([]);
      setError("Query required");
      setSearched(false);
      return;
    }
    setBusy(true);
    setError(null);
    void (async () => {
      try {
        const rows = await props.ports.search(trimmed);
        setHits(rows);
        setSearched(true);
      } catch (err) {
        setHits([]);
        setSearched(true);
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setBusy(false);
      }
    })();
  };

  const onClear = () => {
    setQuery("");
    setHits([]);
    setError(null);
    setSearched(false);
  };

  const hitById = new Map(hits.map((hit) => [hit.eventId, hit]));

  return (
    <div
      className={`message-search-panel product-door-surface message-search-panel--${SEARCH_JUMP_POLISH_WAVE1_STAMP} message-search-panel--${PRE_BETA8_VISUAL_PORT_STAMP} message-search--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid={`${prefix}-message-search`}
      data-obscur-visual={`${SEARCH_JUMP_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      {props.title ? (
        <h3 data-testid="message-search-title">{props.title}</h3>
      ) : null}
      {props.honesty ? (
        <p className="sr-only" data-testid="message-search-honesty" data-lab-soak-panel="true">
          {props.honesty}
        </p>
      ) : null}
      <form className="auth-form message-search-panel-form" onSubmit={onSubmit}>
        <div className="auth-field">
          <Label
            htmlFor={`${prefix}-message-search-query`}
            data-testid={`${prefix}-message-search-query-label`}
          >
            Search messages
          </Label>
          <Input
            id={`${prefix}-message-search-query`}
            data-testid={`${prefix}-message-search-query`}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search on this device"
            spellCheck={false}
            disabled={busy}
          />
        </div>
        {error ? (
          <p className="auth-error" role="alert" data-testid={`${prefix}-message-search-error`}>
            {error}
          </p>
        ) : null}
        <div className="auth-actions">
          <Button
            type="submit"
            data-testid={`${prefix}-message-search-submit`}
            disabled={busy || query.trim().length === 0}
          >
            {busy ? "Searching…" : "Search"}
          </Button>
          <Button
            type="button"
            variant="outline"
            data-testid={`${prefix}-message-search-clear`}
            disabled={busy || (query.length === 0 && hits.length === 0)}
            onClick={onClear}
          >
            Clear
          </Button>
        </div>
      </form>
      <p className="muted text-sm" data-testid={`${prefix}-message-search-hits-count`}>
        {hits.length} hit{hits.length === 1 ? "" : "s"}
      </p>
      <MessageSearchHitsList
        testIdPrefix={prefix}
        showEmpty={searched && !error}
        hits={hits.map((hit) => ({
          id: hit.eventId,
          label: `${shortScope(hit.scopeId)} · ${hit.plaintext.slice(0, 80)}`,
          source: hit.source,
        }))}
        onOpen={props.onOpenHit
          ? (id) => {
            const hit = hitById.get(id);
            if (hit) {
              props.onOpenHit?.(hit);
            }
          }
          : undefined}
      />
    </div>
  );
}
