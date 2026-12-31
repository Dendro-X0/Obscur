/**
 * Visual port of v2.0.0-beta.7 `audio-player.tsx` chrome.
 * Presentational only · device-local waveform bars · ≠ waveform Pass · ≠ AV Pass.
 */

import { useEffect, useRef, useState } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { IconPause, IconPlay, IconVolume } from "./beta7-media-icons";

export type DonorBeta7AudioPlayerSurfaceProps = Readonly<{
  src: string;
  fileName?: string;
  className?: string;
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

const FALLBACK_PEAKS = Array.from({ length: 32 }, (_, index) => (
  0.28 + ((index * 17) % 48) / 100
));

export function DonorBeta7AudioPlayerSurface(props: DonorBeta7AudioPlayerSurfaceProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) {
      return;
    }
    const onTime = () => setCurrent(el.currentTime || 0);
    const onMeta = () => setDuration(el.duration || 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onVol = () => setVolume(el.volume);
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("loadedmetadata", onMeta);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("volumechange", onVol);
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("loadedmetadata", onMeta);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("volumechange", onVol);
    };
  }, [props.src]);

  const togglePlay = () => {
    const el = audioRef.current;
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

  const progressPercent = duration > 0
    ? Math.max(0, Math.min(100, (current / duration) * 100))
    : 0;
  const volumePercent = Math.round(volume * 100);

  return (
    <div
      data-testid="media-player-chrome"
      data-kind="audio"
      data-donor="beta7"
      className={cn(
        "relative group flex w-full min-w-0 flex-col gap-3 overflow-hidden rounded-[24px] p-4",
        "border border-zinc-200/80 bg-zinc-50 text-zinc-900 shadow-[0_12px_36px_rgba(15,23,42,0.12)]",
        "dark:border-white/5 dark:bg-zinc-900 dark:text-zinc-100 dark:shadow-[0_15px_40px_rgba(0,0,0,0.4)]",
        props.className,
      )}
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-24 w-24 rounded-full bg-purple-500/18 blur-[40px] dark:bg-purple-600/20" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-16 w-16 rounded-full bg-blue-500/14 blur-[30px] dark:bg-blue-600/10" />

      <audio ref={audioRef} data-testid="media-player-audio" src={props.src} preload="metadata" />

      {props.fileName ? (
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-md border border-zinc-300/80 bg-zinc-200/70 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-white/70">
            Audio
          </span>
          <strong className="truncate text-xs font-bold">{props.fileName}</strong>
        </div>
      ) : null}

      <div className="flex items-center gap-4">
        <button
          type="button"
          data-testid="media-player-play"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg transition-all hover:scale-105 hover:shadow-purple-500/20 active:scale-90"
          aria-label={playing ? "Pause" : "Play"}
          onClick={togglePlay}
        >
          {playing ? <IconPause size={20} /> : <IconPlay size={20} className="ml-0.5" />}
        </button>

        <div className="min-w-0 flex-1">
          <div
            className="mb-1 flex h-9 w-full items-end gap-0.5"
            data-testid="media-player-waveform"
            aria-hidden
          >
            {FALLBACK_PEAKS.map((peak, index) => (
              <span
                key={index}
                className={cn(
                  "flex-1 rounded-sm transition-colors",
                  (index / FALLBACK_PEAKS.length) * 100 <= progressPercent
                    ? "bg-purple-500"
                    : "bg-zinc-300 dark:bg-white/15",
                )}
                style={{ height: `${Math.max(18, peak * 100)}%` }}
              />
            ))}
          </div>
          <p className="mb-1 text-[9px] font-medium text-zinc-500 dark:text-white/35">
            Waveform Pass not claimed · device-local bars only
          </p>
          <div className="mb-1.5 flex items-center justify-between px-0.5">
            <span
              className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-900 dark:text-white/90"
              data-testid="media-player-time"
            >
              {formatTime(current)}
            </span>
            <span className="text-[11px] font-bold text-zinc-600 dark:text-white/40">
              {formatTime(duration)}
            </span>
          </div>
          <div className="group/seek relative h-2 w-full cursor-pointer overflow-hidden rounded-full bg-zinc-200/90 transition-all hover:h-2.5 dark:bg-white/5">
            <div
              className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-purple-500 to-purple-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
            <input
              type="range"
              min={0}
              max={100}
              step={0.1}
              value={progressPercent}
              data-testid="media-player-seek"
              aria-label="Audio progress"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              onChange={(event) => {
                const el = audioRef.current;
                if (!el || duration <= 0) {
                  return;
                }
                const next = (Number(event.target.value) / 100) * duration;
                el.currentTime = next;
                setCurrent(next);
              }}
            />
          </div>
        </div>
      </div>

      <div className="mt-1 flex items-center justify-between border-t border-zinc-200/90 px-1 pt-3 dark:border-white/5">
        <div className="flex items-center gap-2 text-zinc-600 opacity-80 transition-opacity group-hover:opacity-100 dark:text-white/50 dark:opacity-65">
          <IconVolume size={12} />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            data-testid="media-player-volume"
            className="h-1 w-16 cursor-pointer accent-purple-500"
            aria-label="Audio volume"
            onChange={(event) => {
              const el = audioRef.current;
              const next = Number(event.target.value);
              if (el) {
                el.volume = next;
              }
              setVolume(next);
            }}
          />
          <span
            className="text-[9px] font-black lowercase tracking-widest text-zinc-500 dark:text-white/30"
            data-testid="media-player-volume-label"
          >
            vol {volumePercent}%
          </span>
        </div>
      </div>
    </div>
  );
}
