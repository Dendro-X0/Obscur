/**
 * FFW2 — Files Faces Wave 2 (thread players · preview control chrome).
 * ≠ AV Pass · ≠ PiP Pass invent · ≠ Soft L3 invent.
 */

export const FILES_FACES_WAVE2 = true as const;
export const FILES_FACES_WAVE2_PASS_INVENT = false as const;
export const FILES_FACES_WAVE2_AV_PASS = false as const;
export const FILES_FACES_WAVE2_PIP_PASS = false as const;
export const FILES_FACES_WAVE2_SPEED_PASS = false as const;
export const FILES_FACES_WAVE2_WAVEFORM_PASS = false as const;
export const FILES_FACES_WAVE2_SOFT_L3_INVENT = false as const;
export const FILES_FACES_WAVE2_MAIN_SHELL_DUMP = false as const;

export const FILES_FACES_WAVE2_NAMED_ASK = "files faces Wave 2" as const;
export const FILES_FACES_WAVE2_PROOF_GATE = "verify:files-faces-wave2" as const;
export const FILES_FACES_WAVE2_OWNER =
  "apps/desktop-ui/src/storage/MediaPlayerChrome.tsx" as const;
export const FILES_FACES_WAVE2_STAMP = "ffw2" as const;

export const FILES_FACES_WAVE2_SURFACES = [
  "media-player-chrome--ffw2",
  "thread-attachment-card--ffw2",
  "vault-preview--ffw2",
] as const;

export const MEDIA_PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;
