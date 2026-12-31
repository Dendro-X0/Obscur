/**
 * R125 — device-local preferred dial type residue.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ video usable Pass · ≠ conference invent.
 */

import type { VoiceCallType } from "./ports";

export const PREFERRED_DIAL_TYPE_STORAGE_PREFIX = "obscur.vite.preferred-dial-type.v1";

export const getPreferredDialTypeStorageKey = (profileId: string): string => (
  `${PREFERRED_DIAL_TYPE_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

export const nextPreferredDialType = (current: VoiceCallType): VoiceCallType => (
  current === "voice" ? "video" : "voice"
);

export const preferredDialTypeLabel = (value: VoiceCallType): string => (
  value === "video" ? "Video" : "Voice"
);

export const readPreferredDialType = (profileId: string): VoiceCallType => {
  if (typeof window === "undefined" || !window.localStorage) {
    return "voice";
  }
  try {
    const raw = window.localStorage.getItem(getPreferredDialTypeStorageKey(profileId));
    return raw === "video" ? "video" : "voice";
  } catch {
    return "voice";
  }
};

export const writePreferredDialType = (
  profileId: string,
  value: VoiceCallType,
): VoiceCallType => {
  const next: VoiceCallType = value === "video" ? "video" : "voice";
  if (typeof window === "undefined" || !window.localStorage) {
    return next;
  }
  try {
    window.localStorage.setItem(getPreferredDialTypeStorageKey(profileId), next);
  } catch {
    // best-effort residue
  }
  return next;
};

/** R164 — reset local preferred dial residue to voice default. */
export const clearPreferredDialType = (profileId: string): VoiceCallType => {
  if (typeof window !== "undefined" && window.localStorage) {
    try {
      window.localStorage.removeItem(getPreferredDialTypeStorageKey(profileId));
    } catch {
      // best-effort residue
    }
  }
  return "voice";
};
