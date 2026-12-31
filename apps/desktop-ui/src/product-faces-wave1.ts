/**
 * PFW1 — Product Faces Wave 1 (Discovery · invite composer · profiles picker).
 * ≠ invent aesthetic · ≠ MainShell dump · ≠ Soft L3 invent · ≠ invent Pass.
 */

export const PRODUCT_FACES_WAVE1 = true as const;
export const PRODUCT_FACES_WAVE1_PASS_INVENT = false as const;
export const PRODUCT_FACES_WAVE1_MAIN_SHELL_DUMP = false as const;
export const PRODUCT_FACES_WAVE1_INVENT_AESTHETIC = false as const;
export const PRODUCT_FACES_WAVE1_RELAY_DISCOVERY_PASS = false as const;
  /** Multi-profile Pass — stamped under named ask MPP1b. */
  export const PRODUCT_FACES_WAVE1_MULTI_PROFILE_PASS = true as const;

export const PRODUCT_FACES_WAVE1_NAMED_ASK = "product faces Wave 1" as const;
export const PRODUCT_FACES_WAVE1_PROOF_GATE = "verify:product-faces-wave1" as const;
export const PRODUCT_FACES_WAVE1_OWNER =
  "apps/desktop-ui/src/discovery/DiscoveryDoor.tsx" as const;
export const PRODUCT_FACES_WAVE1_STAMP = "pfw1" as const;

export const PRODUCT_FACES_WAVE1_SURFACES = [
  "discovery-door--pfw1",
  "invitation-composer",
  "profiles-picker--pfw1",
  "product-door-tab-search",
] as const;

export type DiscoverySurfaceId = "everything" | "add_friend" | "communities";

export const DISCOVERY_SURFACES: ReadonlyArray<Readonly<{
  id: DiscoverySurfaceId;
  label: string;
}>> = [
  { id: "everything", label: "Everything" },
  { id: "add_friend", label: "Add friend" },
  { id: "communities", label: "Communities" },
] as const;

export const DEFAULT_INVITATION_INTRO =
  "Hello! I'd like to connect on Obscur." as const;

export const PROFILES_PICKER_SHOW_ON_STARTUP_KEY =
  "obscur.remaster.profilesPicker.showOnStartup" as const;

export const readProfilesPickerShowOnStartup = (): boolean => {
  try {
    if (typeof localStorage === "undefined") {
      return true;
    }
    const raw = localStorage.getItem(PROFILES_PICKER_SHOW_ON_STARTUP_KEY);
    if (raw === null) {
      return true;
    }
    return raw === "1" || raw === "true";
  } catch {
    return true;
  }
};

export const writeProfilesPickerShowOnStartup = (value: boolean): void => {
  try {
    if (typeof localStorage === "undefined") {
      return;
    }
    localStorage.setItem(
      PROFILES_PICKER_SHOW_ON_STARTUP_KEY,
      value ? "1" : "0",
    );
  } catch {
    // ignore
  }
};

/** Normalize hex pubkey candidates from search / invite paste. */
export const extractHexPubkeyCandidate = (raw: string): string | null => {
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }
  const hex = trimmed.replace(/^0x/i, "");
  if (/^[0-9a-fA-F]{64}$/.test(hex)) {
    return hex.toLowerCase();
  }
  const embedded = trimmed.match(/[0-9a-fA-F]{64}/);
  return embedded ? embedded[0]!.toLowerCase() : null;
};

export const shortFingerprint = (value: string): string => {
  const trimmed = value.trim();
  if (trimmed.length <= 18) {
    return trimmed;
  }
  return `${trimmed.slice(0, 8)}…${trimmed.slice(-8)}`;
};
