/**
 * FFW2 / beta.7 visual port — shared audio/video player chrome.
 * Wraps DonorBeta7* surfaces (media-player-speed · media-player-pip live there).
 * ≠ PiP Pass not claimed · ≠ speed sync Pass · ≠ AV Pass.
 */

import type { ReactNode } from "react";
import { DonorBeta7AudioPlayerSurface } from "../donor/DonorBeta7AudioPlayerSurface";
import { DonorBeta7VideoPlayerSurface } from "../donor/DonorBeta7VideoPlayerSurface";
import {
  FILES_FACES_WAVE2_STAMP,
  MEDIA_PLAYBACK_SPEEDS,
} from "../files-faces-wave2";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type MediaPlayerChromeProps = Readonly<{
  src: string;
  kind: "audio" | "video";
  fileName?: string;
  posterHint?: ReactNode;
  compact?: boolean;
  onStatus?: (message: string) => void;
}>;

export { MEDIA_PLAYBACK_SPEEDS };

export function MediaPlayerChrome(props: MediaPlayerChromeProps) {
  if (props.kind === "audio") {
    return (
      <div
        className={`media-player-chrome media-player-chrome--ffw2 media-player-chrome--pb8v1 media-player-chrome--beta7${props.compact ? " media-player-chrome--compact" : ""}`}
        data-files-faces={FILES_FACES_WAVE2_STAMP}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-obscur-visual={`${FILES_FACES_WAVE2_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP} beta7`}
        data-donor="beta7"
      >
        <DonorBeta7AudioPlayerSurface
          src={props.src}
          fileName={props.fileName}
          onStatus={props.onStatus}
        />
        {props.posterHint}
      </div>
    );
  }

  return (
    <div
      className={`media-player-chrome media-player-chrome--ffw2 media-player-chrome--pb8v1 media-player-chrome--beta7${props.compact ? " media-player-chrome--compact" : ""}`}
      data-files-faces={FILES_FACES_WAVE2_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${FILES_FACES_WAVE2_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP} beta7`}
      data-donor="beta7"
    >
      <DonorBeta7VideoPlayerSurface
        src={props.src}
        compact={props.compact}
        onStatus={props.onStatus}
      />
      {props.posterHint}
    </div>
  );
}
