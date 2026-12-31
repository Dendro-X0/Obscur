/**
 * Visual port of v2.0.0-beta.7 `video-player.tsx` control chrome.
 * Presentational only · src prop from remaster quarantine URLs · ≠ PiP Pass · ≠ AV Pass.
 *
 * Window preview uses createPortal → document.body so React events stay alive
 * (imperative appendChild broke minimize / speed) and ancestor transforms cannot
 * trap `position:fixed`. Soft L3 / Pass invent false.
 */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@dweb/ui-kit/cn";
import {
  IconChevron,
  IconMaximize,
  IconMinimize,
  IconPause,
  IconPip,
  IconPlay,
  IconSkipBack,
  IconSkipForward,
  IconVolume,
} from "./beta7-media-icons";

const PLAYBACK_RATES = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;
const SKIP_SECONDS = 10;

export type DonorBeta7VideoPlayerSurfaceProps = Readonly<{
  src: string;
  className?: string;
  compact?: boolean;
  onStatus?: (message: string) => void;
}>;

const formatTime = (time: number): string => {
  if (!Number.isFinite(time) || time < 0) {
    return "0:00";
  }
  const mins = Math.floor(time / 60);
  const secs = Math.floor(time % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

export function DonorBeta7VideoPlayerSurface(props: DonorBeta7VideoPlayerSurfaceProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playbackSnapshotRef = useRef<Readonly<{
    time: number;
    playing: boolean;
    pending: boolean;
  }>>({ time: 0, playing: false, pending: false });
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [speed, setSpeed] = useState(1);
  const [rateOpen, setRateOpen] = useState(false);
  const [pipActive, setPipActive] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  /** Legacy Obscur cue — expand inside the Obscur window only · ≠ OS/taskbar fullscreen. */
  const [windowPreview, setWindowPreview] = useState(false);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) {
      return;
    }
    const onTime = () => setCurrent(el.currentTime || 0);
    const onMeta = () => setDuration(el.duration || 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onVol = () => setVolume(el.volume);
    const onEnterPip = () => setPipActive(true);
    const onLeavePip = () => setPipActive(false);
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("loadedmetadata", onMeta);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("volumechange", onVol);
    el.addEventListener("enterpictureinpicture", onEnterPip);
    el.addEventListener("leavepictureinpicture", onLeavePip);
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("loadedmetadata", onMeta);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("volumechange", onVol);
      el.removeEventListener("enterpictureinpicture", onEnterPip);
      el.removeEventListener("leavepictureinpicture", onLeavePip);
    };
  }, [props.src, windowPreview]);

  useEffect(() => {
    if (!windowPreview) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }
      event.preventDefault();
      if (typeof document !== "undefined" && document.fullscreenElement) {
        void document.exitFullscreen?.().catch(() => undefined);
      }
      const el = videoRef.current;
      playbackSnapshotRef.current = {
        time: el?.currentTime || 0,
        playing: el ? !el.paused : false,
        pending: true,
      };
      setRateOpen(false);
      setWindowPreview(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [windowPreview]);

  useEffect(() => {
    if (!rateOpen) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      if (target.closest("[data-testid='media-player-speed']")
        || target.closest("[data-testid='media-player-speed-menu']")) {
        return;
      }
      setRateOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown, true);
    return () => window.removeEventListener("pointerdown", onPointerDown, true);
  }, [rateOpen]);

  useEffect(() => {
    const el = videoRef.current;
    if (el) {
      el.playbackRate = speed;
    }
  }, [speed, props.src, windowPreview]);

  /** Restore time/play after portal remount (createPortal keeps React events alive). */
  useEffect(() => {
    if (!playbackSnapshotRef.current.pending) {
      return;
    }
    const el = videoRef.current;
    if (!el) {
      return;
    }
    const snap = playbackSnapshotRef.current;
    playbackSnapshotRef.current = { ...snap, pending: false };
    const restore = () => {
      try {
        el.currentTime = snap.time;
      } catch {
        /* seek race while metadata loads */
      }
      el.playbackRate = speed;
      el.volume = volume;
      if (snap.playing) {
        void el.play().catch(() => undefined);
      } else {
        el.pause();
      }
    };
    if (el.readyState >= 1) {
      restore();
      return;
    }
    el.addEventListener("loadedmetadata", restore, { once: true });
    return () => el.removeEventListener("loadedmetadata", restore);
  }, [windowPreview, speed, volume]);

  const capturePlaybackSnapshot = () => {
    const el = videoRef.current;
    playbackSnapshotRef.current = {
      time: el?.currentTime || current,
      playing: el ? !el.paused : playing,
      pending: true,
    };
  };

  const exitWindowPreview = () => {
    if (typeof document !== "undefined" && document.fullscreenElement) {
      void document.exitFullscreen?.().catch(() => undefined);
    }
    capturePlaybackSnapshot();
    setRateOpen(false);
    setWindowPreview(false);
  };

  const toggleWindowPreview = () => {
    if (typeof document !== "undefined" && document.fullscreenElement) {
      void document.exitFullscreen?.().catch(() => undefined);
    }
    capturePlaybackSnapshot();
    setRateOpen(false);
    setWindowPreview((prev) => !prev);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) {
      return;
    }
    if (el.paused) {
      void el.play().catch(() => {
        props.onStatus?.("Playback blocked by browser policy · AV Pass not claimed");
      });
    } else {
      el.pause();
    }
  };

  const seekBy = (delta: number) => {
    const el = videoRef.current;
    if (!el) {
      return;
    }
    el.currentTime = Math.max(0, Math.min(el.duration || 0, el.currentTime + delta));
  };

  const progressPercent = duration > 0
    ? Math.max(0, Math.min(100, (current / duration) * 100))
    : 0;
  const showDock = hovering || !playing || windowPreview;
  const volumePercent = Math.round(volume * 100);
  const thumbLeft = `clamp(0.75rem, ${progressPercent}%, calc(100% - 0.75rem))`;

  const stage = (
    <div
      data-testid="media-player-chrome"
      data-kind="video"
      data-donor="beta7"
      data-pip={pipActive ? "true" : "false"}
      data-window-preview={windowPreview ? "true" : "false"}
      data-fullscreen={windowPreview ? "true" : "false"}
      className={cn(
        "group relative flex items-center justify-center transition-all duration-500",
        windowPreview
          ? "media-player-chrome--window-preview h-full w-full overflow-visible rounded-none bg-black shadow-none ring-0 aspect-auto"
          : cn(
            "w-full overflow-hidden rounded-[24px] aspect-video",
            "bg-zinc-100 shadow-[0_20px_55px_rgba(15,23,42,0.15)] ring-1 ring-zinc-300/70",
            "dark:bg-zinc-950 dark:shadow-[0_25px_60px_rgba(0,0,0,0.5)] dark:ring-white/10",
            props.compact && "rounded-xl",
          ),
        props.className,
      )}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => {
        if (windowPreview) {
          return;
        }
        setHovering(false);
        setRateOpen(false);
      }}
    >
      {loading ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-md">
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-purple-500 border-t-transparent" />
        </div>
      ) : null}

      <video
        ref={videoRef}
        className={cn(
          "absolute inset-0 h-full w-full max-h-full max-w-full cursor-pointer",
          props.compact && !windowPreview ? "object-cover" : "object-contain",
        )}
        data-testid="media-player-video"
        src={props.src}
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onLoadStart={() => {
          if (playbackSnapshotRef.current.pending) {
            return;
          }
          setLoading(true);
        }}
        onCanPlay={() => setLoading(false)}
        onLoadedMetadata={() => setLoading(false)}
      />

      {!playing ? (
        <button
          type="button"
          data-testid="media-player-center-play"
          aria-label="Play"
          className="absolute inset-0 z-20 flex items-center justify-center bg-transparent"
          onClick={togglePlay}
        >
          <div
            className={cn(
              "relative flex items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-transform group-hover:scale-110 active:scale-90",
              props.compact ? "h-14 w-14" : "h-24 w-24",
            )}
          >
            <div
              className={cn(
                "absolute animate-pulse rounded-full bg-purple-600/20 blur-2xl",
                props.compact ? "h-10 w-10" : "h-16 w-16",
              )}
            />
            <IconPlay
              size={props.compact ? 24 : 40}
              className="relative z-10 ml-1 text-white"
            />
          </div>
        </button>
      ) : null}

      {showDock ? (
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 z-30",
            windowPreview
              ? "bottom-0 px-0"
              : cn(
                "bottom-2 px-2",
                props.compact ? "sm:bottom-3 sm:px-3" : "sm:bottom-6 sm:px-6",
              ),
          )}
          data-testid="media-player-bar"
        >
          <div
            data-testid="video-player-control-dock"
            data-compact={props.compact ? "true" : "false"}
            data-layout={windowPreview ? "edge" : "inline"}
            className={cn(
              "pointer-events-auto mx-auto flex w-full flex-col border border-zinc-300/80 backdrop-blur-3xl",
              windowPreview
                ? "max-w-none gap-2 rounded-none border-x-0 border-b-0 bg-gradient-to-t from-black/85 via-zinc-950/75 to-zinc-950/40 px-0 pb-3 pt-3 shadow-none dark:from-black/90 dark:via-zinc-950/80 dark:to-zinc-950/35 sm:gap-3 sm:pb-5 sm:pt-4"
                : cn(
                  "max-w-4xl gap-2 rounded-2xl bg-white/90 p-2.5 shadow-[0_16px_35px_rgba(15,23,42,0.2)]",
                  "dark:border-white/10 dark:bg-zinc-900/80 dark:shadow-[0_16px_35px_rgba(0,0,0,0.55)]",
                  props.compact
                    ? "gap-1.5 rounded-xl p-2"
                    : "sm:gap-4 sm:rounded-[24px] sm:p-4",
                ),
            )}
          >
            <div
              data-testid="media-player-seek-row"
              className={cn(
                "group/seek relative flex w-full cursor-pointer items-center box-border",
                /* Inset so the scrubber thumb never clips past the container edge. */
                windowPreview ? "h-8 px-5 sm:px-8" : "h-5",
              )}
            >
              <div
                className={cn(
                  "relative w-full overflow-visible bg-zinc-200/90 transition-all dark:bg-white/10",
                  windowPreview
                    ? "h-2.5 rounded-full group-hover/seek:h-3 sm:h-3"
                    : "h-1.5 rounded-full group-hover/seek:h-2",
                )}
              >
                <div
                  className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-purple-600 via-purple-500 to-blue-400 shadow-[0_0_10px_rgba(147,51,234,0.5)]"
                  style={{ width: `${progressPercent}%` }}
                />
                <div
                  data-testid="media-player-seek-thumb"
                  className={cn(
                    "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-purple-500 bg-white shadow-2xl transition-all",
                    windowPreview
                      ? "h-4 w-4 scale-100 opacity-100"
                      : "h-3 w-3 scale-75 opacity-0 group-hover/seek:scale-100 group-hover/seek:opacity-100",
                  )}
                  style={{ left: thumbLeft }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={0.1}
                value={progressPercent}
                data-testid="media-player-seek"
                aria-label="Video progress"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                onChange={(event) => {
                  const el = videoRef.current;
                  if (!el || duration <= 0) {
                    return;
                  }
                  const next = (Number(event.target.value) / 100) * duration;
                  el.currentTime = next;
                  setCurrent(next);
                }}
              />
            </div>

            <div
              className={cn(
                "flex items-center gap-2",
                windowPreview
                  ? "justify-between px-3 sm:px-6"
                  : cn(
                    "px-0.5",
                    props.compact
                      ? "flex-wrap justify-between gap-y-1.5"
                      : "justify-between sm:px-1",
                  ),
              )}
            >
              <div
                className={cn(
                  "flex min-w-0 items-center",
                  props.compact ? "gap-1" : "gap-1.5 sm:gap-4",
                )}
              >
                <button
                  type="button"
                  data-testid="media-player-rewind"
                  className={cn(
                    "shrink-0 rounded-xl p-1.5 transition-all active:scale-95",
                    windowPreview
                      ? "text-white/70 hover:bg-white/10 hover:text-white"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-white/55 dark:hover:bg-white/10 dark:hover:text-white",
                  )}
                  aria-label={`Skip back ${SKIP_SECONDS} seconds`}
                  onClick={(event) => {
                    event.stopPropagation();
                    seekBy(-SKIP_SECONDS);
                  }}
                >
                  <IconSkipBack size={props.compact ? 16 : 18} />
                </button>
                <button
                  type="button"
                  data-testid="media-player-play"
                  className={cn(
                    "shrink-0 transition-all hover:scale-110 active:scale-95",
                    windowPreview
                      ? "text-white/90 hover:text-white"
                      : "text-zinc-700 hover:text-zinc-950 dark:text-white/70 dark:hover:text-white",
                  )}
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={(event) => {
                    event.stopPropagation();
                    togglePlay();
                  }}
                >
                  {playing
                    ? <IconPause size={windowPreview ? 24 : props.compact ? 18 : 22} />
                    : <IconPlay size={windowPreview ? 24 : props.compact ? 18 : 22} />}
                </button>
                <button
                  type="button"
                  data-testid="media-player-forward"
                  className={cn(
                    "shrink-0 rounded-xl p-1.5 transition-all active:scale-95",
                    windowPreview
                      ? "text-white/70 hover:bg-white/10 hover:text-white"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-white/55 dark:hover:bg-white/10 dark:hover:text-white",
                  )}
                  aria-label={`Skip forward ${SKIP_SECONDS} seconds`}
                  onClick={(event) => {
                    event.stopPropagation();
                    seekBy(SKIP_SECONDS);
                  }}
                >
                  <IconSkipForward size={props.compact ? 16 : 18} />
                </button>
                <div
                  className={cn(
                    "flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em]",
                    windowPreview
                      ? "text-white/55"
                      : "text-zinc-600 dark:text-white/50",
                    !props.compact && "sm:gap-3 sm:text-[11px]",
                  )}
                  data-testid="media-player-time"
                >
                  <span className={cn("tabular-nums", windowPreview ? "text-white/90" : "text-zinc-900 dark:text-white/90")}>
                    {formatTime(current)}
                  </span>
                  <span className="translate-y-[-1px] opacity-20">|</span>
                  <span className="tabular-nums">{formatTime(duration)}</span>
                </div>
              </div>

              <div
                className={cn(
                  "flex min-w-0 items-center",
                  props.compact ? "gap-1" : "shrink-0 gap-1.5 sm:gap-3",
                )}
              >
                <div className="relative">
                  <button
                    type="button"
                    data-testid="media-player-speed"
                    data-speed={String(speed)}
                    className={cn(
                      "inline-flex items-center justify-center gap-1 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all",
                      windowPreview
                        ? "border-white/15 bg-white/10 text-white/85 hover:bg-white/15"
                        : "border-zinc-300/75 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10",
                      props.compact ? "min-w-[2.25rem] px-1.5 py-1" : "min-w-[2.75rem] px-2 py-1.5",
                    )}
                    onClick={(event) => {
                      event.stopPropagation();
                      setRateOpen((open) => !open);
                    }}
                  >
                    {speed}X
                    <IconChevron size={12} />
                  </button>
                  {rateOpen ? (
                    <div
                      className={cn(
                        "absolute bottom-full right-0 z-50 mb-2 min-w-[5rem] overflow-hidden rounded-xl border p-1 shadow-xl",
                        windowPreview
                          ? "border-white/15 bg-zinc-950/95"
                          : "border-zinc-300/80 bg-white dark:border-white/10 dark:bg-zinc-900",
                      )}
                      data-testid="media-player-speed-menu"
                      onClick={(event) => event.stopPropagation()}
                    >
                      {PLAYBACK_RATES.map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          data-testid={`media-player-speed-${rate}`}
                          data-active={speed === rate ? "true" : "false"}
                          className={cn(
                            "block w-full rounded-lg px-3 py-1.5 text-left text-[10px] font-black uppercase tracking-widest",
                            speed === rate
                              ? "bg-purple-500/15 text-purple-300"
                              : windowPreview
                                ? "text-white/70 hover:bg-white/10"
                                : "text-zinc-600 hover:bg-zinc-100 dark:text-white/70 dark:hover:bg-white/10",
                          )}
                          onClick={(event) => {
                            event.stopPropagation();
                            setSpeed(rate);
                            setRateOpen(false);
                            props.onStatus?.(
                              `Playback speed ${rate}X local · speed sync Pass not claimed`,
                            );
                          }}
                        >
                          {rate}X
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>

                <label
                  className={cn(
                    "flex items-center gap-1",
                    windowPreview ? "text-white/70" : "text-zinc-600 dark:text-white/55",
                  )}
                  onClick={(event) => event.stopPropagation()}
                >
                  <IconVolume size={14} />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    data-testid="media-player-volume"
                    className={cn("accent-purple-500", props.compact ? "w-10" : "w-14")}
                    onChange={(event) => {
                      const el = videoRef.current;
                      const next = Number(event.target.value);
                      if (el) {
                        el.volume = next;
                      }
                      setVolume(next);
                    }}
                  />
                  {props.compact ? (
                    <span className="sr-only" data-testid="media-player-volume-label">
                      {volumePercent}%
                    </span>
                  ) : (
                    <span
                      className={cn(
                        "text-[9px] font-black tracking-widest",
                        windowPreview ? "text-white/40" : "text-zinc-500 dark:text-white/30",
                      )}
                      data-testid="media-player-volume-label"
                    >
                      {volumePercent}%
                    </span>
                  )}
                </label>

                <button
                  type="button"
                  data-testid="media-player-pip"
                  className={cn(
                    "rounded-xl p-1.5 transition-all",
                    windowPreview
                      ? "text-white/70 hover:bg-white/10 hover:text-white"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-white/55 dark:hover:bg-white/10",
                  )}
                  aria-label="Picture in picture"
                  onClick={(event) => {
                    event.stopPropagation();
                    void (async () => {
                      const el = videoRef.current;
                      if (!el) {
                        return;
                      }
                      try {
                        if (document.pictureInPictureElement === el) {
                          await document.exitPictureInPicture();
                          props.onStatus?.("Exited picture-in-picture · PiP Pass not claimed");
                          return;
                        }
                        if (!document.pictureInPictureEnabled) {
                          props.onStatus?.("PiP unavailable on this device · PiP Pass not claimed");
                          return;
                        }
                        await el.requestPictureInPicture();
                        props.onStatus?.(
                          "Playing in picture-in-picture · PiP Pass not claimed · Soft L3 invent not claimed",
                        );
                      } catch {
                        props.onStatus?.("PiP request failed · PiP Pass not claimed");
                      }
                    })();
                  }}
                >
                  <IconPip size={16} />
                </button>

                <button
                  type="button"
                  data-testid="media-player-fullscreen"
                  className={cn(
                    "rounded-xl p-1.5 transition-all",
                    windowPreview
                      ? "text-white/70 hover:bg-white/10 hover:text-white"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-white/55 dark:hover:bg-white/10",
                  )}
                  aria-label={windowPreview ? "Exit window preview" : "Expand in window"}
                  aria-pressed={windowPreview}
                  onClick={(event) => {
                    event.stopPropagation();
                    if (windowPreview) {
                      exitWindowPreview();
                      return;
                    }
                    toggleWindowPreview();
                  }}
                >
                  {windowPreview ? <IconMinimize size={16} /> : <IconMaximize size={16} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );

  if (windowPreview && portalReady && typeof document !== "undefined") {
    return (
      <>
        <div
          className={cn(
            "aspect-video w-full rounded-[24px] bg-zinc-950/80 ring-1 ring-zinc-300/40 dark:ring-white/10",
            props.compact && "rounded-xl",
            props.className,
          )}
          aria-hidden="true"
          data-testid="media-player-inline-placeholder"
        />
        {createPortal(
          <div
            className="fixed inset-0 z-[14000] flex bg-black"
            data-testid="media-player-window-preview"
            onPointerDown={(event) => event.stopPropagation()}
          >
            {stage}
          </div>,
          document.body,
        )}
      </>
    );
  }

  return stage;
}
