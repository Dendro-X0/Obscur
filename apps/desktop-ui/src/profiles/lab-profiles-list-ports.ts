/**
 * R43 — lab ProfilesListPorts: active profile only (+ optional remaster residue peers).
 * Uses remaster-only localStorage key · refuses PWA profile registry import.
 */

import type { ProfilesListPorts, RemasterProfileRow } from "./ports";

export const REMASTER_PROFILES_LIST_KEY = "obscur.remaster.profiles.list.v1";

type RemasterProfilesResidue = Readonly<{
  version: 1;
  profiles: ReadonlyArray<RemasterProfileRow>;
}>;

const readResidue = (): ReadonlyArray<RemasterProfileRow> => {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(REMASTER_PROFILES_LIST_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as RemasterProfilesResidue;
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.profiles)) {
      return [];
    }
    return parsed.profiles.filter((row) => (
      typeof row?.profileId === "string" && row.profileId.trim().length > 0
    ));
  } catch {
    return [];
  }
};

export const createLabProfilesListPorts = (
  activeProfileId: string,
  activeLabel?: string,
): ProfilesListPorts => ({
  listProfiles: async () => {
    const activeId = activeProfileId.trim() || "lab";
    const label = (activeLabel ?? "").trim() || activeId;
    const residue = readResidue().filter((row) => row.profileId !== activeId);
    const active: RemasterProfileRow = { profileId: activeId, label };
    return [active, ...residue];
  },
});
