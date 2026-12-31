/**
 * GA8 — notifications / block / privacy depth (client).
 * GA8c Pass stamp · ≠ invent push delivery Pass · ≠ PWA dump · gaClaimable false.
 */

export const GA8 = true as const;
export const GA8_PASS_INVENT = false as const;
/** GA8c named ask · notify + block + privacy receipts depth met. */
export const GA8_DEPTH_CLAIMABLE = true as const;
export const GA8_PUSH_DELIVERY_PASS_INVENT = false as const;
export const GA8_MAIN_SHELL_DUMP = false as const;
export const GA8_PWA_SETTINGS_DUMP = false as const;
export const GA8_GA_CLAIMABLE = false as const;
export const GA8_ENV_ASK = false as const;

export const GA8_NAMED_ASK = "GA8 notifications block privacy" as const;
export const GA8_PROOF_GATE = "verify:ga8" as const;
export const GA8_OWNER = "apps/desktop-ui/src/settings/SettingsDoor.tsx" as const;
export const GA8_STAMP = "ga8" as const;
export const GA8B_STAMP = "ga8b" as const;
export const GA8_PASS_STAMP = "ga8c" as const;
export const GA8C_STAMP = "ga8c" as const;

/** Thin faces retained under depth Pass. */
export const GA8_THIN_FACES_RETAINED = [
  "settings/PushNotificationsPanel",
  "settings privacy hideReadReceipts",
  "trust/TrustDoor blocked scope",
] as const;

/** GA8b product faces. */
export const GA8B_FACES_LANDED = [
  "settings/NotificationPreferencesPanel",
  "trust blocked empty + block-by-pubkey form",
] as const;

/** GA8c privacy polish faces. */
export const GA8C_FACES_LANDED = [
  "settings privacy receipts card",
  "settings privacy hideTyping / hidePresence",
] as const;

/** Depth owed cleared under GA8c stamp. */
export const GA8_DEPTH_OWED = [] as const;

export const GA8_SURFACES = [
  "ga8-notifications-block-privacy",
  "PushNotificationsPanel",
  "NotificationPreferencesPanel",
  "GA8_DEPTH_CLAIMABLE",
] as const;

export type Ga8DepthReadiness = Readonly<{
  thinFacesPresent: boolean;
  notificationsPrefReady: boolean;
  blocklistFaceReady: boolean;
  privacyPolishReady: boolean;
  classification: "Ready" | "Blocked";
  blockReason: "depth" | "operator" | "none";
  depthClaimable: boolean;
  detail: string;
}>;

/**
 * Pure readiness · depthClaimable mirrors stamp only when all faces Ready.
 */
export const classifyGa8DepthReadiness = (params: Readonly<{
  thinFacesPresent: boolean;
  notificationsPrefReady: boolean;
  blocklistFaceReady: boolean;
  privacyPolishReady: boolean;
}>): Ga8DepthReadiness => {
  if (
    params.thinFacesPresent
    && params.notificationsPrefReady
    && params.blocklistFaceReady
    && params.privacyPolishReady
  ) {
    return {
      thinFacesPresent: true,
      notificationsPrefReady: true,
      blocklistFaceReady: true,
      privacyPolishReady: true,
      classification: "Ready",
      blockReason: "none",
      depthClaimable: GA8_DEPTH_CLAIMABLE,
      detail:
        "Ready · GA8c privacy polish + Pass stamp · push delivery invent false · gaClaimable false",
    };
  }
  if (params.thinFacesPresent) {
    return {
      thinFacesPresent: true,
      notificationsPrefReady: params.notificationsPrefReady,
      blocklistFaceReady: params.blocklistFaceReady,
      privacyPolishReady: params.privacyPolishReady,
      classification: "Blocked",
      blockReason: "depth",
      depthClaimable: false,
      detail:
        "Blocked (depth) · notify prefs / blocklist / privacy polish owed · invent false",
    };
  }
  return {
    thinFacesPresent: false,
    notificationsPrefReady: params.notificationsPrefReady,
    blocklistFaceReady: params.blocklistFaceReady,
    privacyPolishReady: params.privacyPolishReady,
    classification: "Blocked",
    blockReason: "depth",
    depthClaimable: false,
    detail: "Blocked (depth) · thin remaster faces incomplete · invent false",
  };
};
