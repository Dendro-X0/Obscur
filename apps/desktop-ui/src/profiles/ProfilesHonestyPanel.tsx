import { useEffect, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { copyMessagePlaintext } from "../private-trust/copy-message-plaintext";
import type { ProfilesListPorts, RemasterProfileRow } from "./ports";

/**
 * R43 / R163 / R204 / R255 / R271 — Settings Identity profiles honesty · read-only
 * · ≠ multi-profile Pass invent · empty copy.
 */

export type ProfilesHonestyPanelProps = Readonly<{
  activeProfileId: string;
  ports: ProfilesListPorts;
}>;

export function ProfilesHonestyPanel(props: ProfilesHonestyPanelProps) {
  const [rows, setRows] = useState<ReadonlyArray<RemasterProfileRow>>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = () => {
    void (async () => {
      try {
        const next = await props.ports.listProfiles();
        setRows(next);
        setError(null);
        setStatus("Profiles list refreshed · multi-profile Pass not claimed · ≠ switcher invent");
      } catch (err) {
        setRows([]);
        setError(err instanceof Error ? err.message : String(err));
        setStatus(null);
      }
    })();
  };

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const next = await props.ports.listProfiles();
        if (!cancelled) {
          setRows(next);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setRows([]);
          setError(err instanceof Error ? err.message : String(err));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.ports]);

  const activeId = props.activeProfileId.trim();

  return (
    <aside
      className="profiles-honesty"
      data-testid="profiles-honesty"
      data-lab-soak-panel="true"
    >
      <h3 data-testid="profiles-honesty-title">Profiles</h3>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="profiles-honesty-title-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Profiles");
              setStatus(
                ok
                  ? "Copied profiles honesty title copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy title
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="profiles-honesty-title-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy title");
              setStatus(
                ok
                  ? "Copied profiles honesty title copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy title-copy action
        </Button>
      </div>
      <p className="muted" data-testid="profiles-honesty-copy">
        This window uses one remaster profile scope. Multi-profile Pass / TitleBar switcher
        not claimed · ≠ PWA profile menu dump.
      </p>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="profiles-honesty-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("profiles honesty copy");
              setStatus(
                ok
                  ? "Copied profiles honesty copy copy · Soft L3 invent not claimed · Continuity invent not claimed · AV invent not claimed · DHT invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy honesty-copy action
        </Button>
      <div
        className="muted"
        data-testid="profiles-active-id"
        data-profile-id={activeId}
      >
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="profiles-active-id-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(activeId);
              setStatus(
                ok
                  ? "Copied profiles active id copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy profiles active id
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="profiles-active-id-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy profiles active id");
              setStatus(
                ok
                  ? "Copied profiles active id copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy profiles active id copy
        </Button>
        Active: <strong data-testid="profiles-active-id-value">{activeId || "(none)"}</strong>
        <div className="auth-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="profiles-active-id-value-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(activeId || "(none)");
                setStatus(
                  ok
                    ? "Copied profiles active id value copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy value
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="profiles-active-id-value-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy value");
                setStatus(
                  ok
                    ? "Copied profiles active id value copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy value-copy action
          </Button>
        </div>
      </div>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="profiles-active-copy"
          disabled={!activeId}
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(activeId);
              setStatus(
                ok
                  ? "Copied active profile id · Soft L3 invent not claimed · multi-profile Pass invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy active
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="profiles-active-copy-copy"
          disabled={!activeId}
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy active");
              setStatus(
                ok
                  ? "Copied profiles active copy copy · Soft L3 invent not claimed · Continuity invent not claimed · AV invent not claimed · DHT invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy active-copy action
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="profiles-list-refresh"
          onClick={refresh}
        >
          Refresh profiles
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="profiles-list-refresh-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Refresh profiles");
              setStatus(
                ok
                  ? "Copied profiles list refresh copy · Soft L3 invent not claimed · multi-profile Pass invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy refresh profiles action
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="profiles-list-refresh-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy refresh profiles action");
              setStatus(
                ok
                  ? "Copied profiles list refresh copy copy · Soft L3 invent not claimed · Continuity invent not claimed · AV invent not claimed · DHT invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy list-refresh-copy action
        </Button>
      </div>
      {error ? (
        <div className="auth-actions">
          <p className="muted" role="alert" data-testid="profiles-list-error">{error}</p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="profiles-list-error-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(error);
                setStatus(
                  ok
                    ? "Copied profiles list error · Soft L3 invent not claimed · multi-profile Pass invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy error
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="profiles-list-error-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy error");
                setStatus(
                  ok
                    ? "Copied profiles list error copy copy · Soft L3 invent not claimed · Continuity invent not claimed · AV invent not claimed · DHT invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy list-error-copy action
          </Button>
        </div>
      ) : null}
      <p className="muted" data-testid="profiles-list-count">
        Known on this device (read-only): {rows.length}
      </p>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="profiles-list-count-copy"
          onClick={() => {
            void (async () => {
              const text = `Known on this device (read-only): ${rows.length}`;
              const ok = await copyMessagePlaintext(text);
              setStatus(
                ok
                  ? "Copied profiles list count · Soft L3 invent not claimed · multi-profile Pass invent not claimed · cross-device clipboard sync invent not claimed"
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
          data-testid="profiles-list-count-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy count");
              setStatus(
                ok
                  ? "Copied profiles list count copy copy · Soft L3 invent not claimed · Continuity invent not claimed · AV invent not claimed · DHT invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy list-count-copy action
        </Button>
      </div>
      {rows.length > 0 ? (
        <ul data-testid="profiles-list">
          {rows.map((row) => (
            <li
              key={row.profileId}
              data-testid="profiles-list-row"
              data-profile-id={row.profileId}
              data-active={row.profileId === activeId ? "true" : "false"}
            >
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="profiles-list-row-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext(row.profileId);
                    setStatus(
                      ok
                        ? "Copied profiles list row copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy profiles list row
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="profiles-list-row-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy profiles list row");
                    setStatus(
                      ok
                        ? "Copied profiles list row copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy profiles list row copy
              </Button>
              {row.label}
              {row.label !== row.profileId ? ` · ${row.profileId}` : ""}
              {row.profileId === activeId ? " · active" : ""}
              {" "}
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="profiles-list-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext(row.profileId);
                    setStatus(
                      ok
                        ? "Copied profile id · Soft L3 invent not claimed · multi-profile Pass invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy id
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="profiles-list-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy id");
                    setStatus(
                      ok
                        ? "Copied profiles list copy copy · Soft L3 invent not claimed · Continuity invent not claimed · AV invent not claimed · DHT invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy list-copy action
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="auth-actions">
          <p className="muted" data-testid="profiles-list-empty">
            No profile rows yet.
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="profiles-list-empty-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("No profile rows yet.");
                setStatus(
                  ok
                    ? "Copied profiles list empty · Soft L3 invent not claimed · multi-profile Pass invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy empty
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="profiles-list-empty-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy empty");
                setStatus(
                  ok
                    ? "Copied profiles list empty copy copy · Soft L3 invent not claimed · Continuity invent not claimed · AV invent not claimed · DHT invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy list-empty-copy action
          </Button>
        </div>
      )}
      {status ? (
        <div className="auth-actions">
          <p className="muted" data-testid="profiles-list-status">{status}</p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="profiles-list-status-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(status);
                setStatus(
                  ok
                    ? "Copied profiles list status · Soft L3 invent not claimed · multi-profile Pass invent not claimed · cross-device clipboard sync invent not claimed"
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
            data-testid="profiles-list-status-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy status");
                setStatus(
                  ok
                    ? "Copied profiles list status copy copy · Soft L3 invent not claimed · Continuity invent not claimed · AV invent not claimed · DHT invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy list-status-copy action
          </Button>
        </div>
      ) : null}
    </aside>
  );
}
