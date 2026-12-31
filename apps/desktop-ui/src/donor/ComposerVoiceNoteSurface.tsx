/**
 * Composer voice-note mic densify — MediaRecorder → pending attach File.
 * Recording chrome floats via portal · ≠ Soft L3 invent · ≠ media upload Pass · ≠ Tor Verified.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  extensionForVoiceNoteMime,
  getVoiceNoteRecordingCapability,
} from "../private-trust/chrome/voice-note-recording-capability";
import { ComposerAnchoredFloat } from "./ComposerAnchoredFloat";

export type ComposerVoiceNoteSurfaceProps = Readonly<{
  onCaptured: (file: File) => void;
  disabled?: boolean;
  onStatusLineChange?: (next: string) => void;
  unsupportedLabel?: string;
  permissionDeniedLabel?: string;
  emptyLabel?: string;
  recordingLabel?: string;
  startLabel?: string;
  stopLabel?: string;
  cancelLabel?: string;
}>;

export function ComposerVoiceNoteSurface(props: ComposerVoiceNoteSurfaceProps) {
  const disabled = props.disabled === true;
  const [recording, setRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const elapsedRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const discardOnStopRef = useRef(false);
  const micRef = useRef<HTMLSpanElement | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const releaseStream = useCallback(() => {
    if (!streamRef.current) {
      return;
    }
    for (const track of streamRef.current.getTracks()) {
      track.stop();
    }
    streamRef.current = null;
  }, []);

  useEffect(() => () => {
    clearTimer();
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      discardOnStopRef.current = true;
      try {
        recorder.stop();
      } catch {
        // ignore teardown races
      }
    }
    releaseStream();
  }, [clearTimer, releaseStream]);

  const beginWithStream = useCallback((
    stream: MediaStream,
    preferredMimeType: string | null,
  ) => {
    streamRef.current = stream;
    const recorder = preferredMimeType
      ? new MediaRecorder(stream, { mimeType: preferredMimeType })
      : new MediaRecorder(stream);
    const outputMimeType = recorder.mimeType || preferredMimeType || "audio/webm";
    mediaRecorderRef.current = recorder;
    chunksRef.current = [];
    discardOnStopRef.current = false;
    elapsedRef.current = 0;
    setElapsedSec(0);

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunksRef.current.push(event.data);
      }
    };

    recorder.onstop = () => {
      clearTimer();
      setRecording(false);
      const discard = discardOnStopRef.current;
      discardOnStopRef.current = false;
      releaseStream();
      mediaRecorderRef.current = null;
      if (discard) {
        chunksRef.current = [];
        return;
      }
      if (chunksRef.current.length === 0) {
        props.onStatusLineChange?.(
          props.emptyLabel ?? "No audio captured · try again · ≠ media upload Pass",
        );
        return;
      }
      const blob = new Blob(chunksRef.current, { type: outputMimeType });
      chunksRef.current = [];
      const durationSeconds = Math.max(0, Math.floor(elapsedRef.current));
      const extension = extensionForVoiceNoteMime(outputMimeType);
      const file = new File(
        [blob],
        `voice-note-${Date.now()}-d${durationSeconds}.${extension}`,
        { type: outputMimeType },
      );
      props.onCaptured(file);
    };

    recorder.start();
    setRecording(true);
    timerRef.current = setInterval(() => {
      elapsedRef.current += 1;
      setElapsedSec(elapsedRef.current);
    }, 1000);
  }, [clearTimer, props, releaseStream]);

  const startRecording = async () => {
    const capability = getVoiceNoteRecordingCapability();
    if (!capability.supported) {
      props.onStatusLineChange?.(
        props.unsupportedLabel
          ?? `Voice recording unavailable (${capability.reasonCode}) · ≠ media upload Pass`,
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      beginWithStream(stream, capability.preferredMimeType);
    } catch {
      props.onStatusLineChange?.(
        props.permissionDeniedLabel
          ?? "Microphone permission denied · ≠ media upload Pass",
      );
    }
  };

  const stopRecording = (discard: boolean) => {
    const recorder = mediaRecorderRef.current;
    if (!recorder || recorder.state === "inactive") {
      setRecording(false);
      releaseStream();
      return;
    }
    discardOnStopRef.current = discard;
    try {
      recorder.stop();
    } catch {
      setRecording(false);
      releaseStream();
    }
  };

  const formatElapsed = (seconds: number): string => {
    const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
    const ss = String(seconds % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  };

  return (
    <div
      className="pt-composer-voice-note composer-voice-note-surface composer-voice-note-surface--pb8v1 relative inline-flex shrink-0 items-center"
      data-testid="composer-voice-note"
      data-recording={recording ? "true" : "false"}
      data-u9-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <ComposerAnchoredFloat
        open={recording}
        anchorRef={micRef}
        testId="composer-voice-recording"
        className="pt-composer-voice-float"
        widthPx={280}
      >
        <div
          className={cn(
            "composer-voice-recording-panel",
            "flex items-center gap-2 rounded-2xl border border-border/60 bg-card/95 p-2 shadow-xl backdrop-blur-xl",
          )}
        >
          <span
            className="inline-block size-2 animate-pulse rounded-full bg-red-500"
            aria-hidden
          />
          <span className="text-sm text-muted-foreground" data-testid="composer-voice-elapsed">
            {(props.recordingLabel ?? "Recording")} · {formatElapsed(elapsedSec)}
          </span>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="rounded-full"
            data-testid="composer-voice-note-stop"
            onClick={() => {
              stopRecording(false);
            }}
          >
            {props.stopLabel ?? "Stop"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="rounded-full"
            data-testid="composer-voice-note-cancel"
            onClick={() => {
              stopRecording(true);
            }}
          >
            {props.cancelLabel ?? "Cancel"}
          </Button>
        </div>
      </ComposerAnchoredFloat>
      <span ref={micRef} className="inline-flex shrink-0">
        <Button
          type="button"
          size="icon"
          variant={recording ? "secondary" : "ghost"}
          className={cn(
            "pt-composer-voice-mic pt-composer-action-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-full p-0",
            "text-muted-foreground hover:bg-black/5 hover:text-foreground dark:hover:bg-white/5",
          )}
          disabled={disabled || recording}
          data-testid="composer-voice-note-start"
          aria-label={props.startLabel ?? "Record voice note"}
          aria-pressed={recording}
          onClick={() => {
            void startRecording();
          }}
        >
          <svg viewBox="0 0 24 24" className="pt-composer-action-icon" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"
            />
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"
            />
          </svg>
          <span className="sr-only">{props.startLabel ?? "Voice"}</span>
        </Button>
      </span>
    </div>
  );
}
