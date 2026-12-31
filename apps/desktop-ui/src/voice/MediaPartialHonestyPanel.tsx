import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { copyMessagePlaintext } from "../private-trust/copy-message-plaintext";
import { probeMediaDevices } from "./camera-device-probe";
import {
  evaluateMediaPartialReadiness,
  remasterMediaPartialReadinessInput,
  type MediaPartialReadinessInput,
} from "./media-partial-readiness";

/**
 * R44 / R110 / R117 / R195 / R5e / R5f — Settings Calls media honesty + camera/mic probe ·
 * ≠ invent conference Pass.
 */

export type MediaPartialHonestyPanelProps = Readonly<{
  input?: MediaPartialReadinessInput;
}>;

export function MediaPartialHonestyPanel(props: MediaPartialHonestyPanelProps) {
  const [probeOverride, setProbeOverride] = useState<Partial<MediaPartialReadinessInput> | null>(
    null,
  );
  const [status, setStatus] = useState<string | null>(null);
  const [probing, setProbing] = useState(false);

  const input = remasterMediaPartialReadinessInput({
    ...(props.input ?? {}),
    ...(probeOverride ?? {}),
  });
  const readiness = evaluateMediaPartialReadiness(input);

  return (
    <aside
      className="media-partial-honesty"
      data-testid="media-partial-honesty"
      data-lab-soak-panel="true"
      data-video-usable={readiness.videoUsableClaimable ? "true" : "false"}
      data-conference={readiness.conferenceClaimable ? "true" : "false"}
      data-stranger-hitch={readiness.strangerHitchClaimable ? "true" : "false"}
      data-camera-device={input.hasCameraDevicePresent ? "true" : "false"}
      data-mic-device={input.hasMicDevicePresent ? "true" : "false"}
    >
      <h3 data-testid="media-partial-honesty-title">Media Partial honesty</h3>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-honesty-title-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Media Partial honesty");
              setStatus(
                ok
                  ? "Copied media partial honesty title copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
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
          data-testid="media-partial-honesty-title-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy title");
              setStatus(
                ok
                  ? "Copied media partial honesty title copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy partial-honesty-title-copy action
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-honesty-refresh"
          disabled={probing}
          onClick={() => {
            setProbing(true);
            void (async () => {
              try {
                const probe = await probeMediaDevices();
                let hasCameraUsable = false;
                if (probe.hasCameraDevicePresent && typeof navigator !== "undefined"
                  && navigator.mediaDevices?.getUserMedia) {
                  try {
                    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                    hasCameraUsable = stream.getVideoTracks().some((track) => track.readyState === "live");
                    for (const track of stream.getTracks()) {
                      track.stop();
                    }
                  } catch {
                    hasCameraUsable = false;
                  }
                }
                setProbeOverride({
                  hasCameraDevicePresent: probe.hasCameraDevicePresent,
                  hasMicDevicePresent: probe.hasMicDevicePresent,
                  hasCameraUsable,
                });
                const parts = [
                  probe.hasMicDevicePresent
                    ? `mic listed (${probe.audioInputCount})`
                    : "no mic listed",
                  probe.hasCameraDevicePresent
                    ? `camera listed (${probe.videoInputCount})`
                    : "no camera listed",
                  hasCameraUsable ? "camera acquire ok" : "camera acquire fail",
                ];
                const readinessNow = evaluateMediaPartialReadiness(
                  remasterMediaPartialReadinessInput({
                    hasCameraDevicePresent: probe.hasCameraDevicePresent,
                    hasMicDevicePresent: probe.hasMicDevicePresent,
                    hasCameraUsable,
                  }),
                );
                const videoBit = readinessNow.videoUsableClaimable
                  ? "1:1 video usable Pass"
                  : "video usable not claimed";
                const hitchBit = readinessNow.strangerHitchClaimable
                  ? "stranger hitch Pass"
                  : "stranger hitch Pass not claimed";
                setStatus(
                  `Media honesty refreshed · ${parts.join(" · ")} · ${videoBit} · ${hitchBit} · conference invent not claimed`,
                );
              } catch {
                setProbeOverride({
                  hasCameraDevicePresent: false,
                  hasMicDevicePresent: false,
                  hasCameraUsable: false,
                });
                setStatus(
                  "Media honesty refreshed · device probe failed · video usable not claimed · conference invent not claimed · stranger hitch Pass not claimed",
                );
              } finally {
                setProbing(false);
              }
            })();
          }}
        >
          Refresh media honesty
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-honesty-refresh-copy"
          onClick={() => {
            void (async () => {
              const text = "Refresh media honesty";
              const ok = await copyMessagePlaintext(text);
              setStatus(
                ok
                  ? "Copied media partial honesty refresh copy · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy refresh action
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-honesty-refresh-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy refresh action");
              setStatus(
                ok
                  ? "Copied media partial honesty refresh copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy partial-honesty-refresh-copy action
        </Button>
      </div>
      <p className="muted" data-testid="media-partial-honesty-copy">
        {readiness.honesty}
      </p>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-honesty-copy-copy"
          onClick={() => {
            void (async () => {
                  const ok = await copyMessagePlaintext(readiness.honesty);
              setStatus(
                ok
                  ? "Copied media partial honesty copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy partial-honesty-copy action
        </Button>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-honesty-body-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(readiness.honesty);
              setStatus(
                ok
                  ? "Copied media partial honesty body copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy honesty
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-honesty-body-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy honesty");
              setStatus(
                ok
                  ? "Copied media partial honesty body copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy partial-honesty-body-copy action
        </Button>
      </div>
      <p className="muted" data-testid="media-partial-counts">
        {readiness.metCount} met · {readiness.partialCount} partial · {readiness.owedCount} owed
      </p>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-counts-copy"
          onClick={() => {
            void (async () => {
              const text = (
                `${readiness.metCount} met`
                + ` · ${readiness.partialCount} partial`
                + ` · ${readiness.owedCount} owed`
              );
              const ok = await copyMessagePlaintext(text);
              setStatus(
                ok
                  ? "Copied media partial counts copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy counts
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-counts-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy counts");
              setStatus(
                ok
                  ? "Copied media partial counts copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy partial-counts-copy action
        </Button>
      </div>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-summary-copy"
          onClick={() => {
            void (async () => {
              const text = (
                `${readiness.honesty}`
                + ` · ${readiness.metCount} met`
                + ` · ${readiness.partialCount} partial`
                + ` · ${readiness.owedCount} owed`
              );
              const ok = await copyMessagePlaintext(text);
              setStatus(
                ok
                  ? "Copied media Partial summary · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy summary
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-summary-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy summary");
              setStatus(
                ok
                  ? "Copied media partial summary copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy partial-summary-copy action
        </Button>
      </div>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-criteria-copy"
          disabled={readiness.criteria.length === 0}
          onClick={() => {
            void (async () => {
              const text = readiness.criteria
                .map((row) => `${row.label} · ${row.state} · ${row.detail}`)
                .join("\n");
              const ok = await copyMessagePlaintext(text);
              setStatus(
                ok
                  ? "Copied media Partial criteria · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy criteria
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="media-partial-criteria-copy-copy"
          disabled={readiness.criteria.length === 0}
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy criteria");
              setStatus(
                ok
                  ? "Copied media partial criteria copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy partial-criteria-copy action
        </Button>
      </div>
      <ul className="media-partial-criteria">
        {readiness.criteria.map((row) => (
          <li
            key={row.id}
            data-testid="media-partial-criterion"
            data-criterion={row.id}
            data-state={row.state}
          >
            <strong data-testid="media-partial-criterion-label">{row.label}</strong>
            <div className="auth-actions">
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="media-partial-criterion-label-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext(row.label);
                    setStatus(
                      ok
                        ? "Copied media partial criterion label copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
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
                data-testid="media-partial-criterion-label-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy label");
                    setStatus(
                      ok
                        ? "Copied media partial criterion label copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy label-copy action
              </Button>
            </div>
            <span className="muted" data-testid="media-partial-criterion-detail"> · {row.state} · {row.detail}</span>
            <div className="auth-actions">
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="media-partial-criterion-detail-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext(`${row.state} · ${row.detail}`);
                    setStatus(
                      ok
                        ? "Copied media partial criterion detail copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy detail
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="media-partial-criterion-detail-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy detail");
                    setStatus(
                      ok
                        ? "Copied media partial criterion detail copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy detail-copy action
              </Button>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="media-partial-criterion-copy"
              data-criterion={row.id}
              onClick={() => {
                void (async () => {
                  const text = `${row.label} · ${row.state} · ${row.detail}`;
                  const ok = await copyMessagePlaintext(text);
                  setStatus(
                    ok
                      ? "Copied media partial criterion copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy criterion
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="media-partial-criterion-copy-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext("Copy criterion");
                  setStatus(
                    ok
                      ? "Copied media partial criterion copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy partial-criterion-copy action
            </Button>
          </li>
        ))}
      </ul>
      {status ? (
        <div className="auth-actions">
          <p className="muted" data-testid="media-partial-honesty-status">{status}</p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="media-partial-honesty-status-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(status);
                setStatus(
                  ok
                    ? "Copied media Partial honesty status · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · stranger hitch invent not claimed · cross-device clipboard sync invent not claimed"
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
            data-testid="media-partial-honesty-status-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy status");
                setStatus(
                  ok
                    ? "Copied media partial honesty status copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy partial-honesty-status-copy action
          </Button>
        </div>
      ) : null}
    </aside>
  );
}
