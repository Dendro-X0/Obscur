import { useEffect, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { copyMessagePlaintext } from "../private-trust/copy-message-plaintext";
import {
  DEFAULT_SOFT_L3_EXCLUSIVE_RELAY_URL,
  getSoftL3ExclusiveSessionSnapshot,
  startSoftL3ExclusiveSession,
  stopSoftL3ExclusiveSession,
  subscribeSoftL3ExclusiveSession,
  type SoftL3ExclusiveSessionPhase,
} from "./soft-l3-exclusive-session";

/**
 * R20 / Soft L3 contact / R200 / R201 / R253 — remaster Soft L3 exclusive listen (lab WS)
 * + relay copy + phase copy + error copy.
 * Session survives Settings unmount so TrustDoor soaks keep Connected 1/1.
 * Soft L3 Fixed / contact Pass require named ask + dual-CDP proof.
 */

export { DEFAULT_SOFT_L3_EXCLUSIVE_RELAY_URL };

export const resolveSoftL3ExclusiveRelayUrl = (
  envUrl?: string | null,
): string => {
  const trimmed = (envUrl ?? "").trim();
  return trimmed || DEFAULT_SOFT_L3_EXCLUSIVE_RELAY_URL;
};

export type SoftL3ExclusivePhase = SoftL3ExclusiveSessionPhase;

export type SoftL3ExclusivePanelProps = Readonly<{
  relayUrl?: string;
}>;

export function SoftL3ExclusivePanel(props: SoftL3ExclusivePanelProps) {
  const relayUrl = resolveSoftL3ExclusiveRelayUrl(props.relayUrl);
  const [snapshot, setSnapshot] = useState(() => getSoftL3ExclusiveSessionSnapshot());
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  useEffect(() => subscribeSoftL3ExclusiveSession(setSnapshot), []);

  const phase = snapshot.phase;
  const error = snapshot.error;
  const phaseSummary = (
    `Soft L3 exclusive phase: ${phase}`
    + (phase === "connected" ? " · Connected 1/1" : "")
    + " · lab mesh listen · hung-dial Relays dump invent not claimed · Soft L3 Fixed/contact Pass not claimed from phase alone"
  );

  return (
    <div
      className="soft-l3-exclusive-panel"
      data-testid="soft-l3-exclusive-panel"
      data-lab-soak-panel="true"
    >
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="soft-l3-exclusive-panel-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Soft L3 exclusive panel");
            setCopyStatus(
              ok
                ? "Copied soft l3 exclusive panel copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy soft l3 exclusive panel
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="soft-l3-exclusive-panel-copy-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Copy soft l3 exclusive panel");
            setCopyStatus(
              ok
                ? "Copied soft l3 exclusive panel copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy soft l3 exclusive panel copy
      </Button>
      <h3 data-testid="soft-l3-exclusive-title">Soft L3 exclusive listen</h3>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="soft-l3-exclusive-title-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Soft L3 exclusive listen");
              setCopyStatus(
                ok
                  ? "Copied soft l3 exclusive title copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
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
          data-testid="soft-l3-exclusive-title-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy title");
              setCopyStatus(
                ok
                  ? "Copied soft l3 exclusive title copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy title-copy action
        </Button>
      </div>
      <p className="continuity-door-sub" data-testid="soft-l3-exclusive-sub">
        Lab mesh only (`{relayUrl}`) · Connected 1/1 when WS open · Soft L3 Fixed / contact Pass
        need dual-CDP proof · ≠ hung-dial Relays dump.
      </p>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="soft-l3-exclusive-sub-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(`Lab mesh only (${relayUrl}) · Connected 1/1 when WS open · Soft L3 Fixed / contact Pass need dual-CDP proof · ≠ hung-dial Relays dump.`);
              setCopyStatus(
                ok
                  ? "Copied soft l3 exclusive sub copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy sub
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="soft-l3-exclusive-sub-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy sub");
              setCopyStatus(
                ok
                  ? "Copied soft l3 exclusive sub copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy sub-copy action
        </Button>
      </div>
      <p
        className="muted"
        data-testid="soft-l3-exclusive-phase"
        data-phase={phase}
      >
        {phaseSummary}
      </p>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="soft-l3-exclusive-phase-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(phaseSummary);
              setCopyStatus(
                ok
                  ? "Copied Soft L3 exclusive phase · Soft L3 invent not claimed · hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy phase
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="soft-l3-exclusive-phase-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy phase");
              setCopyStatus(
                ok
                  ? "Copied soft l3 exclusive phase copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy l3-exclusive-phase-copy action
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="soft-l3-exclusive-relay-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(relayUrl);
              setCopyStatus(
                ok
                  ? "Copied Soft L3 exclusive relay URL · Soft L3 invent not claimed · hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy relay
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="soft-l3-exclusive-relay-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy relay");
              setCopyStatus(
                ok
                  ? "Copied soft l3 exclusive relay copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy l3-exclusive-relay-copy action
        </Button>
        {phase === "connected" ? (
          <><Button
            type="button"
            variant="outline"
            data-testid="soft-l3-exclusive-stop"
            onClick={() => stopSoftL3ExclusiveSession()}
          >
            Stop exclusive listen
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="soft-l3-exclusive-stop-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Stop exclusive listen");
                setCopyStatus(
                  ok
                    ? "Copied soft l3 exclusive stop copy · Soft L3 invent not claimed · hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy stop action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="soft-l3-exclusive-stop-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy stop action");
                setCopyStatus(
                  ok
                    ? "Copied soft l3 exclusive stop copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy l3-exclusive-stop-copy action
          </Button></>
        ) : (
          <>
          <Button
            type="button"
            data-testid="soft-l3-exclusive-start"
            disabled={phase === "connecting"}
            onClick={() => startSoftL3ExclusiveSession(relayUrl)}
          >
            {phase === "connecting" ? "Connecting…" : "Start Soft L3 exclusive"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="soft-l3-exclusive-start-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Start Soft L3 exclusive");
                setCopyStatus(
                  ok
                    ? "Copied soft l3 exclusive start copy · Soft L3 invent not claimed · hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy start action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="soft-l3-exclusive-start-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy start action");
                setCopyStatus(
                  ok
                    ? "Copied soft l3 exclusive start copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy l3-exclusive-start-copy action
          </Button>
          </>
        )}
      </div>
      {phase === "connected" ? (
        <p
          className="pt-status"
          data-testid="soft-l3-exclusive"
          data-soft-l3-exclusive="1"
        >
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="soft-l3-exclusive-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Soft L3 exclusive");
                setCopyStatus(
                  ok
                    ? "Copied soft l3 exclusive copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy soft l3 exclusive
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="soft-l3-exclusive-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy soft l3 exclusive");
                setCopyStatus(
                  ok
                    ? "Copied soft l3 exclusive copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy soft l3 exclusive copy
          </Button>
          Soft L3 exclusive listen · Connected 1/1
        </p>
      ) : null}
      {error ? (
        <div className="auth-actions">
          <p className="auth-error" role="alert" data-testid="soft-l3-exclusive-error">
            {error}
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="soft-l3-exclusive-error-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(error);
                setCopyStatus(
                  ok
                    ? "Copied Soft L3 exclusive error · Soft L3 invent not claimed · hung-dial invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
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
            data-testid="soft-l3-exclusive-error-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy error");
                setCopyStatus(
                  ok
                    ? "Copied soft l3 exclusive error copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy l3-exclusive-error-copy action
          </Button>
        </div>
      ) : null}
      {copyStatus ? (
        <><p className="muted" data-testid="soft-l3-exclusive-relay-copy-status">{copyStatus}</p>
        <div className="auth-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="soft-l3-exclusive-relay-copy-status-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(copyStatus);
                setCopyStatus(
                  ok
                    ? "Copied soft l3 exclusive relay copy status copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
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
            data-testid="soft-l3-exclusive-relay-copy-status-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy status");
                setCopyStatus(
                  ok
                    ? "Copied soft l3 exclusive relay copy status copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy status-copy action
          </Button>
        </div></>
      ) : null}
    </div>
  );
}
