import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { copyMessagePlaintext } from "../private-trust/copy-message-plaintext";
import {
  MEDIA_KIND_FILTERS,
  type MediaKindFilter,
} from "./media-kind-filter";

/**
 * U2 — presentational media kind filter chips.
 */

export type MediaKindFilterBarProps = Readonly<{
  active: MediaKindFilter;
  counts: Readonly<Record<MediaKindFilter, number>>;
  onChange: (filter: MediaKindFilter) => void;
}>;

export function MediaKindFilterBar(props: MediaKindFilterBarProps) {
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const activeRow = MEDIA_KIND_FILTERS.find((row) => row.id === props.active)
    ?? MEDIA_KIND_FILTERS[0]!;
  const activeLabel = (
    `${activeRow.label} (${props.counts[props.active]})`
  );
  const copyKindLabel = (filterId: MediaKindFilter, label: string) => {
    void (async () => {
      const text = `${label} (${props.counts[filterId]})`;
      const ok = await copyMessagePlaintext(text);
      setCopyStatus(
        ok
          ? `Copied media kind filter ${filterId} copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed`
          : "Copy unavailable",
      );
    })();
  };
  return (
    <div
      className={`media-kind-filter-bar media-kind-filter-bar--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      role="group"
      aria-label="Media kind filter"
      data-testid="media-kind-filter-bar"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <span className="sr-only" data-testid="media-kind-filter-bar-aria-label">Media kind filter</span>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-kind-filter-bar-aria-label-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Media kind filter");
              setCopyStatus(
                ok
                  ? "Copied media kind filter bar aria label copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy aria label
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-kind-filter-bar-aria-label-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy aria label");
              setCopyStatus(
                ok
                  ? "Copied media kind filter bar aria label copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy aria-copy action
        </Button>
      </div>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-bar-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Media kind filter bar");
            setCopyStatus(
              ok
                ? "Copied media kind filter bar copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy media kind filter bar
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-bar-copy-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Copy media kind filter bar");
            setCopyStatus(
              ok
                ? "Copied media kind filter bar copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy media kind filter bar copy
      </Button>
      {MEDIA_KIND_FILTERS.map((filter) => (
        <span key={filter.id} className="auth-actions">
          <Button
            type="button"
            size="sm"
            variant={props.active === filter.id ? "primary" : "outline"}
            aria-pressed={props.active === filter.id}
            data-testid={`media-kind-filter-${filter.id}`}
            onClick={() => props.onChange(filter.id)}
          >
            <span data-testid="media-kind-filter-label">{filter.label}</span>
            <span className="media-kind-filter-count" data-testid="media-kind-filter-count">{props.counts[filter.id]}</span>
          </Button>
            <div className="auth-actions">
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="media-kind-filter-label-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext((`${filter.label} (${props.counts[filter.id]})`));
                    setCopyStatus(
                      ok
                        ? "Copied media kind filter label copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy label
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="media-kind-filter-label-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy label");
                    setCopyStatus(
                      ok
                        ? "Copied media kind filter label copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy label-copy action
              </Button>
            </div>
          <div className="auth-actions">
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="media-kind-filter-count-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext(String(props.counts[filter.id]));
                  setCopyStatus(
                    ok
                      ? "Copied media kind filter count copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy count
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="media-kind-filter-count-copy-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext("Copy count");
                  setCopyStatus(
                    ok
                      ? "Copied media kind filter count copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy count-copy action
            </Button>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid={`media-kind-filter-${filter.id}-copy`}
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(filter.label);
                setCopyStatus(
                  ok
                    ? `Copied media kind filter ${filter.id} copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed`
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy filter
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid={`media-kind-filter-${filter.id}-copy-copy`}
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy filter");
                setCopyStatus(
                  ok
                    ? `Copied media kind filter ${filter.id} copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed`
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy filter-copy action
          </Button>
        </span>
      ))}
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-bar-aria-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Media kind filter");
            setCopyStatus(
              ok
                ? "Copied media kind filter bar aria copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy filter aria
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-bar-aria-copy-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Copy filter aria");
            setCopyStatus(
              ok
                ? "Copied media kind filter bar aria copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy kind-filter-bar-aria-copy action
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-active-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext(activeLabel);
            setCopyStatus(
              ok
                ? "Copied media kind filter active copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy active kind
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-active-copy-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Copy active kind");
            setCopyStatus(
              ok
                ? "Copied media kind filter active copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy kind-filter-active-copy action
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-all-copy"
        onClick={() => copyKindLabel("all", "All")}
      >
        Copy all kind
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-all-copy-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Copy all kind");
            setCopyStatus(
              ok
                ? "Copied media kind filter all copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy kind-filter-all-copy action
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-image-copy"
        onClick={() => copyKindLabel("image", "Images")}
      >
        Copy images kind
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-image-copy-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Copy images kind");
            setCopyStatus(
              ok
                ? "Copied media kind filter image copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy kind-filter-image-copy action
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-other-copy"
        onClick={() => copyKindLabel("other", "Other")}
      >
        Copy other kind
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="media-kind-filter-other-copy-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Copy other kind");
            setCopyStatus(
              ok
                ? "Copied media kind filter other copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy kind-filter-other-copy action
      </Button>
      {copyStatus ? (
        <>
          <p className="muted" data-testid="media-kind-filter-copy-status" role="status">
            {copyStatus}
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-kind-filter-copy-status-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(copyStatus);
                setCopyStatus(
                  ok
                    ? "Copied media kind filter copy status copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy status
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-kind-filter-copy-status-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy status");
                setCopyStatus(
                  ok
                    ? "Copied media kind filter copy status copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy kind-filter-copy-status-copy action
          </Button>
        </>
      ) : null}
    </div>
  );
}
