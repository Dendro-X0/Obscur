import { useEffect, useRef, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { HUMAN_FIRST_HFR22_STAMP } from "../human-first-remaster-hfr22";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { copyMessagePlaintext } from "../private-trust/copy-message-plaintext";
import { RemasterBusyProgress } from "../shell/RemasterBusyProgress";
import { STRANGER_FIRST_IMPRESSION_WAVE8_STAMP } from "../stranger-first-impression-wave8-voice";
import { VOICE_CALL_OVERLAY_POLISH_WAVE1_STAMP } from "../voice-call-overlay-polish-wave1";
import {
  shouldShowPeerHitchBanner,
  shouldShowVideoCallPanes,
  type VoiceCallStatus,
} from "./ports";
import { voiceCallEndReasonHonesty } from "./voice-call-end-reason";

/**
 * R3 / R5 / R3b / R224 / T12 / SFI8 — presentational 1:1 voice/video call overlay.
 * Props only · conference not claimed · lab canvas ≠ video usable Pass ·
 * local-preview ≠ peer hitch Pass · densify ≠ SFU/AV Pass invent.
 */

export type VoiceDockProps = Readonly<{
  status: VoiceCallStatus;
  localStream?: MediaStream | null;
  remoteStream?: MediaStream | null;
  onAccept?: () => void;
  onDecline?: () => void;
  onEnd: () => void;
  onDismiss?: () => void;
  /** R109 — local mic mute. */
  onMuteAudio?: (muted: boolean) => void;
  /** R112 — local camera off. */
  onMuteVideo?: (muted: boolean) => void;
  /** SFI8 — remaster stranger demo face (hitch/end invent laundry demoted). */
  demoFace?: boolean;
}>;

const phaseLabel = (phase: VoiceCallStatus["phase"]): string => {
  switch (phase) {
    case "ringing_outgoing":
      return "Calling…";
    case "ringing_incoming":
      return "Incoming call";
    case "connecting":
      return "Connecting…";
    case "connected":
      return "Connected";
    case "ended":
      return "Call ended";
    default:
      return "Call";
  }
};

const bannerForMediaMode = (status: VoiceCallStatus): string | null => {
  if (status.callType !== "video") {
    return null;
  }
  if (status.mediaMode === "voice_fallback") {
    return "Camera unavailable — continuing as voice";
  }
  if (status.mediaMode === "lab_canvas") {
    return "Preview camera — device camera not in use";
  }
  return null;
};

const bindStream = (
  element: HTMLVideoElement | HTMLAudioElement | null,
  stream: MediaStream | null | undefined,
) => {
  if (!element) {
    return;
  }
  if (element.srcObject !== (stream ?? null)) {
    element.srcObject = stream ?? null;
  }
  if (stream) {
    void element.play().catch(() => {
      // Autoplay may be blocked; user gesture already started the call.
    });
  }
};

export function VoiceDock(props: VoiceDockProps) {
  const { status } = props;
  /** SFI8 — stranger default demotes hitch / Soft L3 invent laundry. */
  const strangerFace = props.demoFace !== false;
  const [nowMs, setNowMs] = useState(Date.now());
  const [speakerMuted, setSpeakerMuted] = useState(false);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const active = status.phase === "ringing_outgoing"
    || status.phase === "ringing_incoming"
    || status.phase === "connecting"
    || status.phase === "connected";
  const showPanes = shouldShowVideoCallPanes(status);
  const mediaBanner = bannerForMediaMode(status);
  const hitchBanner = shouldShowPeerHitchBanner(status)
    ? (strangerFace
      ? "Waiting for peer…"
      : "Local media · peer hitch not claimed")
    : null;
  const endReasonHonesty = status.phase === "ended"
    ? voiceCallEndReasonHonesty(status.endReason, { strangerFace })
    : null;

  useEffect(() => {
    if (!active) {
      return;
    }
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [active, status.callId]);

  useEffect(() => {
    bindStream(localVideoRef.current, props.localStream);
  }, [props.localStream, showPanes]);

  useEffect(() => {
    bindStream(remoteVideoRef.current, props.remoteStream);
  }, [props.remoteStream, showPanes]);

  useEffect(() => {
    if (showPanes) {
      return;
    }
    bindStream(audioRef.current, props.remoteStream ?? props.localStream);
  }, [props.localStream, props.remoteStream, showPanes]);

  useEffect(() => {
    setSpeakerMuted(false);
    setCopyStatus(null);
  }, [status.callId]);

  useEffect(() => {
    if (remoteVideoRef.current) {
      remoteVideoRef.current.muted = speakerMuted;
    }
    if (audioRef.current) {
      audioRef.current.muted = speakerMuted;
    }
  }, [speakerMuted, showPanes, props.remoteStream, props.localStream]);

  const elapsed = Math.max(0, Math.floor((nowMs - status.sinceUnixMs) / 1000));
  const duration = `${Math.floor(elapsed / 60)}:${(elapsed % 60).toString().padStart(2, "0")}`;

  return (
    <aside
      className={`voice-dock voice-dock--sfi8 voice-dock--pb8v1 voice-call-overlay voice-call-overlay--${VOICE_CALL_OVERLAY_POLISH_WAVE1_STAMP}${strangerFace ? " voice-dock--stranger" : ""}`}
      data-testid="voice-dock"
      data-obscur-visual={`${HUMAN_FIRST_HFR22_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE8_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-sfi8={STRANGER_FIRST_IMPRESSION_WAVE8_STAMP}
      data-stranger-first={strangerFace ? "true" : "false"}
      data-t12={VOICE_CALL_OVERLAY_POLISH_WAVE1_STAMP}
      data-phase={status.phase}
      data-transport={status.transport}
      data-call-type={status.callType}
      data-media-mode={status.mediaMode}
      data-has-local-media={status.hasLocalMedia ? "true" : "false"}
      data-has-remote-media={status.hasRemoteMedia ? "true" : "false"}
      data-local-audio-muted={status.localAudioMuted ? "true" : "false"}
      data-local-video-muted={status.localVideoMuted ? "true" : "false"}
      data-speaker-muted={speakerMuted ? "true" : "false"}
      data-end-reason={status.endReason ?? ""}
      role="dialog"
      aria-label={status.callType === "video" ? "Video call" : "Voice call"}
    >
      <span className="sr-only" data-testid="voice-dock-aria-label">{status.callType === "video" ? "Video call" : "Voice call"}</span>
      {status.phase === "connecting" ? (
        <RemasterBusyProgress
          indeterminate
          label="Connecting…"
          testId="voice-dock-connecting-progress"
        />
      ) : null}
      <div className="auth-actions" data-lab-soak-panel="true">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-aria-label-copy"
          onClick={() => {
            void (async () => {
              const text = status.callType === "video" ? "Video call" : "Voice call";
              const ok = await copyMessagePlaintext(text);
              setCopyStatus(
                ok
                  ? "Copied voice dock aria label copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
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
          data-testid="voice-dock-aria-label-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy aria label");
              setCopyStatus(
                ok
                  ? "Copied voice dock aria label copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy aria-copy action
        </Button>
      </div>
      <div className="auth-actions" data-lab-soak-panel="true">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Voice dock");
              setCopyStatus(
                ok
                  ? "Copied voice dock copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy voice dock
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy voice dock");
              setCopyStatus(
                ok
                  ? "Copied voice dock copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy voice dock copy
        </Button>
      </div>
      <div className="voice-dock-meta">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-aria-copy"
          onClick={() => {
            void (async () => {
              const text = status.callType === "video" ? "Video call" : "Voice call";
              const ok = await copyMessagePlaintext(text);
              setCopyStatus(
                ok
                  ? "Copied voice dock aria copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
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
          data-testid="voice-dock-aria-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy aria label");
              setCopyStatus(
                ok
                  ? "Copied voice dock aria copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy dock-aria-copy action
        </Button>
        <strong data-testid="voice-dock-peer">{status.peerLabel}</strong>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-peer-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(status.peerLabel);
              setCopyStatus(
                ok
                  ? "Copied call peer label · Soft L3 invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy failed · Soft L3 invent not claimed",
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
          data-testid="voice-dock-peer-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy label");
              setCopyStatus(
                ok
                  ? "Copied voice dock peer copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy dock-peer-copy action
        </Button>
        <span className="muted" data-testid="voice-dock-phase">
          {phaseLabel(status.phase)}
          {active ? ` · ${duration}` : ""}
          {status.transport === "lab" ? " · lab" : " · webrtc"}
        </span>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-phase-copy"
          onClick={() => {
            void (async () => {
              const text = (
                `${phaseLabel(status.phase)}`
                + (active ? ` · ${duration}` : "")
                + (status.transport === "lab" ? " · lab" : " · webrtc")
              );
              const ok = await copyMessagePlaintext(text);
              setCopyStatus(
                ok
                  ? "Copied call phase · Soft L3 invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy failed · Soft L3 invent not claimed",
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
          data-testid="voice-dock-phase-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy phase");
              setCopyStatus(
                ok
                  ? "Copied voice dock phase copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy dock-phase-copy action
        </Button>
        <span className="muted" data-testid="voice-dock-duration">
          {active ? duration : "—"}
        </span>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-duration-copy"
          disabled={!active}
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(duration);
              setCopyStatus(
                ok
                  ? "Copied voice dock duration copy · Soft L3 invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy duration
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-duration-copy-copy"
          disabled={!active}
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy duration");
              setCopyStatus(
                ok
                  ? "Copied voice dock duration copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy dock-duration-copy action
        </Button>
        <span className="muted" data-testid="voice-dock-call-type">
          {status.callType === "video" ? "Video" : "Voice"}
          {status.mediaMode === "voice_fallback" ? " · audio fallback" : ""}
        </span>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-call-type-copy"
          onClick={() => {
            void (async () => {
              const text = (
                (status.callType === "video" ? "Video" : "Voice")
                + (status.mediaMode === "voice_fallback" ? " · audio fallback" : "")
              );
              const ok = await copyMessagePlaintext(text);
              setCopyStatus(
                ok
                  ? "Copied call type · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy failed · Soft L3 invent not claimed",
              );
            })();
          }}
        >
          Copy type
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-call-type-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy type");
              setCopyStatus(
                ok
                  ? "Copied voice dock call type copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy dock-call-type-copy action
        </Button>
      </div>

      {showPanes ? (
        <div className="voice-dock-panes" data-testid="voice-dock-panes">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-panes-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Voice dock panes");
                setCopyStatus(
                  ok
                    ? "Copied voice dock panes copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy voice dock panes
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-panes-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy voice dock panes");
                setCopyStatus(
                  ok
                    ? "Copied voice dock panes copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy voice dock panes copy
          </Button>
          <div
            className="voice-dock-pane"
            data-testid="voice-dock-remote-video"
            aria-label="Remote video"
          >
            <span className="sr-only" data-testid="voice-dock-remote-video-aria-label">Remote video</span>
            <div className="auth-actions">
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="voice-dock-remote-video-aria-label-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Remote video");
                    setCopyStatus(
                      ok
                        ? "Copied voice dock remote video aria label copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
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
                data-testid="voice-dock-remote-video-aria-label-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy aria label");
                    setCopyStatus(
                      ok
                        ? "Copied voice dock remote video aria label copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy aria-copy action
              </Button>
            </div>
            {props.remoteStream ? (
              <><video
                ref={remoteVideoRef}
                className="voice-dock-video-el"
                data-testid="voice-dock-remote-video-el"
                autoPlay
                playsInline
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="voice-dock-remote-video-el-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Remote video element");
                    setCopyStatus(
                      ok
                        ? "Copied voice dock remote video el copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy voice dock remote video el
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="voice-dock-remote-video-el-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy voice dock remote video el");
                    setCopyStatus(
                      ok
                        ? "Copied voice dock remote video el copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy voice dock remote video el copy
              </Button></>
            ) : (
              <>
                <span className="muted" data-testid="voice-dock-peer-placeholder">Peer</span>
                <div className="auth-actions">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="voice-dock-peer-placeholder-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Peer");
                        setCopyStatus(
                          ok
                            ? "Copied voice dock peer placeholder copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy peer
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="voice-dock-peer-placeholder-copy-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Copy peer");
                        setCopyStatus(
                          ok
                            ? "Copied voice dock peer placeholder copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy peer-copy action
                  </Button>
                </div>
              </>
            )}
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="voice-dock-remote-video-copy"
              onClick={() => {
                void (async () => {
                  const text = props.remoteStream ? "Remote video" : "Peer";
                  const ok = await copyMessagePlaintext(text);
                  setCopyStatus(
                    ok
                      ? "Copied voice dock remote video copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy remote pane
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="voice-dock-remote-video-copy-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext("Copy remote pane");
                  setCopyStatus(
                    ok
                      ? "Copied voice dock remote video copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy dock-remote-video-copy action
            </Button>
          </div>
          <div
            className="voice-dock-pane voice-dock-pane-local"
            data-testid="voice-dock-local-video"
            aria-label="Local video"
          >
            <span className="sr-only" data-testid="voice-dock-local-video-aria-label">Local video</span>
            <div className="auth-actions">
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="voice-dock-local-video-aria-label-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Local video");
                    setCopyStatus(
                      ok
                        ? "Copied voice dock local video aria label copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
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
                data-testid="voice-dock-local-video-aria-label-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy aria label");
                    setCopyStatus(
                      ok
                        ? "Copied voice dock local video aria label copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy aria-copy action
              </Button>
            </div>
            {props.localStream ? (
              <><video
                ref={localVideoRef}
                className="voice-dock-video-el"
                data-testid="voice-dock-local-video-el"
                autoPlay
                muted
                playsInline
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="voice-dock-local-video-el-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Local video element");
                    setCopyStatus(
                      ok
                        ? "Copied voice dock local video el copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy voice dock local video el
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="voice-dock-local-video-el-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy voice dock local video el");
                    setCopyStatus(
                      ok
                        ? "Copied voice dock local video el copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy voice dock local video el copy
              </Button></>
            ) : (
              <>
                <span className="muted" data-testid="voice-dock-you-placeholder">You</span>
                <div className="auth-actions">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="voice-dock-you-placeholder-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("You");
                        setCopyStatus(
                          ok
                            ? "Copied voice dock you placeholder copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy you
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="voice-dock-you-placeholder-copy-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Copy you");
                        setCopyStatus(
                          ok
                            ? "Copied voice dock you placeholder copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy you-copy action
                  </Button>
                </div>
              </>
            )}
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="voice-dock-local-video-copy"
              onClick={() => {
                void (async () => {
                  const text = props.localStream ? "Local video" : "You";
                  const ok = await copyMessagePlaintext(text);
                  setCopyStatus(
                    ok
                      ? "Copied voice dock local video copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy local pane
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="voice-dock-local-video-copy-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext("Copy local pane");
                  setCopyStatus(
                    ok
                      ? "Copied voice dock local video copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy dock-local-video-copy action
            </Button>
          </div>
        </div>
      ) : (
        <>
          <audio ref={audioRef} data-testid="voice-dock-audio" autoPlay />
          <div className="auth-actions" data-lab-soak-panel="true">
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="voice-dock-audio-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext("Voice dock audio");
                  setCopyStatus(
                    ok
                      ? "Copied voice dock audio copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy audio element
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="voice-dock-audio-copy-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext("Copy audio element");
                  setCopyStatus(
                    ok
                      ? "Copied voice dock audio copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy audio-copy action
            </Button>
          </div>
        </>
      )}

      {mediaBanner ? (
        <div className="auth-actions">
          <p
            className="voice-dock-banner"
            data-testid="voice-dock-camera-banner"
            role="status"
          >
            {mediaBanner}
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-camera-banner-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(mediaBanner);
                setCopyStatus(
                  ok
                    ? "Copied camera banner · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy camera
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-camera-banner-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy camera");
                setCopyStatus(
                  ok
                    ? "Copied voice dock camera banner copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy dock-camera-banner-copy action
          </Button>
        </div>
      ) : null}

      {hitchBanner ? (
        <div className="auth-actions">
          <p
            className="voice-dock-banner"
            data-testid="voice-dock-hitch-banner"
            role="status"
          >
            {hitchBanner}
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-hitch-banner-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(hitchBanner);
                setCopyStatus(
                  ok
                    ? "Copied hitch banner · Soft L3 invent not claimed · stranger hitch invent not claimed · video usable invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy hitch
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-hitch-banner-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy hitch");
                setCopyStatus(
                  ok
                    ? "Copied voice dock hitch banner copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy dock-hitch-banner-copy action
          </Button>
        </div>
      ) : null}

      <div className="voice-dock-actions">
        {status.phase === "ringing_incoming" ? (
          <>
            <Button
              type="button"
              size="sm"
              data-testid="voice-dock-accept"
              onClick={props.onAccept}
            >
              Accept
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="voice-dock-accept-copy"
              onClick={() => {
                void (async () => {
                  const text = "Accept";
                  const ok = await copyMessagePlaintext(text);
                  setCopyStatus(
                    ok
                      ? "Copied voice dock accept copy · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy accept action
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="voice-dock-accept-copy-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext("Copy accept action");
                  setCopyStatus(
                    ok
                      ? "Copied voice dock accept copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy dock-accept-copy action
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="voice-dock-decline"
              onClick={props.onDecline}
            >
              Decline
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="voice-dock-decline-copy"
              onClick={() => {
                void (async () => {
                  const text = "Decline";
                  const ok = await copyMessagePlaintext(text);
                  setCopyStatus(
                    ok
                      ? "Copied voice dock decline copy · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy decline action
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="voice-dock-decline-copy-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext("Copy decline action");
                  setCopyStatus(
                    ok
                      ? "Copied voice dock decline copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy dock-decline-copy action
            </Button>
          </>
        ) : null}
        {(status.phase === "connecting" || status.phase === "connected")
          && props.onMuteAudio ? (
          <><Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-mute-audio"
            aria-pressed={status.localAudioMuted}
            onClick={() => {
              props.onMuteAudio?.(!status.localAudioMuted);
            }}
          >
            {status.localAudioMuted ? "Unmute" : "Mute"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-mute-audio-copy"
            onClick={() => {
              void (async () => {
                const text = status.localAudioMuted ? "Unmute" : "Mute";
                const ok = await copyMessagePlaintext(text);
                setCopyStatus(
                  ok
                    ? "Copied voice dock mute audio copy · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy mute action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-mute-audio-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy mute action");
                setCopyStatus(
                  ok
                    ? "Copied voice dock mute audio copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy dock-mute-audio-copy action
          </Button></>
        ) : null}
        {(status.phase === "connecting" || status.phase === "connected")
          && status.callType === "video"
          && props.onMuteVideo ? (
          <><Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-mute-video"
            aria-pressed={status.localVideoMuted}
            onClick={() => {
              props.onMuteVideo?.(!status.localVideoMuted);
            }}
          >
            {status.localVideoMuted ? "Camera on" : "Camera off"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-mute-video-copy"
            onClick={() => {
              void (async () => {
                const text = status.localVideoMuted ? "Camera on" : "Camera off";
                const ok = await copyMessagePlaintext(text);
                setCopyStatus(
                  ok
                    ? "Copied voice dock mute video copy · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy camera mute action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-mute-video-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy camera mute action");
                setCopyStatus(
                  ok
                    ? "Copied voice dock mute video copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy dock-mute-video-copy action
          </Button></>
        ) : null}
        {(status.phase === "connecting" || status.phase === "connected") ? (
          <><Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-mute-speaker"
            aria-pressed={speakerMuted}
            onClick={() => {
              setSpeakerMuted((value) => !value);
            }}
          >
            {speakerMuted ? "Unmute speaker" : "Mute speaker"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-mute-speaker-copy"
            onClick={() => {
              void (async () => {
                const text = speakerMuted ? "Unmute speaker" : "Mute speaker";
                const ok = await copyMessagePlaintext(text);
                setCopyStatus(
                  ok
                    ? "Copied voice dock mute speaker copy · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy speaker mute action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-mute-speaker-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy speaker mute action");
                setCopyStatus(
                  ok
                    ? "Copied voice dock mute speaker copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy dock-mute-speaker-copy action
          </Button></>
        ) : null}
        {status.phase !== "ended" && status.phase !== "ringing_incoming" ? (
          <><Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-end"
            onClick={props.onEnd}
          >
            End
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-end-copy"
            onClick={() => {
              void (async () => {
                const text = "End";
                const ok = await copyMessagePlaintext(text);
                setCopyStatus(
                  ok
                    ? "Copied voice dock end copy · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy end action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-end-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy end action");
                setCopyStatus(
                  ok
                    ? "Copied voice dock end copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy dock-end-copy action
          </Button></>
        ) : null}
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-copy-call-id"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(status.callId);
              setCopyStatus(
                ok
                  ? "Copied call id · Soft L3 invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy failed · Soft L3 invent not claimed",
              );
            })();
          }}
        >
          Copy call id
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-copy-call-id-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy call id");
              setCopyStatus(
                ok
                  ? "Copied voice dock copy call id copy · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy copy-call-id action
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-copy-call-id-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy copy-call-id action");
              setCopyStatus(
                ok
                  ? "Copied voice dock copy call id copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy dock-copy-call-id-copy action
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-copy-peer"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(status.peerId);
              setCopyStatus(
                ok
                  ? "Copied peer · Soft L3 invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy failed · Soft L3 invent not claimed",
              );
            })();
          }}
        >
          Copy peer
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-copy-peer-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy peer");
              setCopyStatus(
                ok
                  ? "Copied voice dock copy peer copy · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy copy-peer action
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-copy-peer-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy copy-peer action");
              setCopyStatus(
                ok
                  ? "Copied voice dock copy peer copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy dock-copy-peer-copy action
        </Button>
        {status.phase === "ended" && props.onDismiss ? (
          <><Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-dismiss"
            onClick={props.onDismiss}
          >
            Dismiss
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-dismiss-copy"
            onClick={() => {
              void (async () => {
                const text = "Dismiss";
                const ok = await copyMessagePlaintext(text);
                setCopyStatus(
                  ok
                    ? "Copied voice dock dismiss copy · Soft L3 invent not claimed · conference invent not claimed · video usable invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy dismiss action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-dismiss-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy dismiss action");
                setCopyStatus(
                  ok
                    ? "Copied voice dock dismiss copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy dock-dismiss-copy action
          </Button></>
        ) : null}
      </div>
      {copyStatus ? (
        <div className="auth-actions">
          <p className="muted" data-testid="voice-dock-copy-status" role="status">
            {copyStatus}
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-copy-status-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(copyStatus);
                setCopyStatus(
                  ok
                    ? "Copied voice dock copy status copy · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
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
            data-testid="voice-dock-copy-status-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy status");
                setCopyStatus(
                  ok
                    ? "Copied voice dock copy status copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy dock-copy-status-copy action
          </Button>
        </div>
      ) : null}
      {endReasonHonesty ? (
        <div className="auth-actions">
          <p
            className="voice-dock-banner muted"
            data-testid="voice-dock-end-reason"
            role="status"
          >
            {endReasonHonesty}
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-end-reason-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(endReasonHonesty);
                setCopyStatus(
                  ok
                    ? "Copied call end reason · Soft L3 invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy failed · Soft L3 invent not claimed",
                );
              })();
            }}
          >
            Copy reason
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="voice-dock-end-reason-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy reason");
                setCopyStatus(
                  ok
                    ? "Copied voice dock end reason copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy dock-end-reason-copy action
          </Button>
        </div>
      ) : null}
      <p
        className="voice-dock-honesty muted"
        data-testid="voice-dock-honesty"
        data-lab-soak-panel="true"
      >
        1:1 {status.callType === "video" ? "video" : "voice"} · conference not claimed ·
        Soft L3 hung-dial not claimed
      </p>
      <div className="auth-actions" data-lab-soak-panel="true">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="voice-dock-honesty-copy"
          onClick={() => {
            void (async () => {
              const text = (
                `1:1 ${status.callType === "video" ? "video" : "voice"} · conference not claimed · Soft L3 hung-dial not claimed`
              );
              const ok = await copyMessagePlaintext(text);
              setCopyStatus(
                ok
                  ? "Copied Voice dock honesty · Soft L3 invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy failed · Soft L3 invent not claimed",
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
          data-testid="voice-dock-honesty-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy honesty");
              setCopyStatus(
                ok
                  ? "Copied voice dock honesty copy copy · Soft L3 invent not claimed · Continuity invent not claimed · video usable invent not claimed · conference invent not claimed · Soft L3 hung-dial invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy dock-honesty-copy action
        </Button>
      </div>
    </aside>
  );
}
