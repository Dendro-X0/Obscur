/**
 * Network product stages — full pages for key CRM faces (not dialogs).
 * ≠ Soft L3 invent · ≠ invent contacts · ≠ directory Pass.
 */

export const NETWORK_PRODUCT_STAGES_STAMP = "nps1" as const;

export type NetworkProductStageId =
  | "directory"
  /** @deprecated Retired — paste/QR is dialog-only; contact details = connection-profile. */
  | "add-contact"
  | "share-me"
  | "connection-profile";

export const networkProductStageTitle = (
  stage: NetworkProductStageId,
  directoryTitle: string,
): string => {
  switch (stage) {
    case "add-contact":
      // Legacy title kept for L1 stamps; stage page is not navigated.
      return "ADD CONTACT";
    case "share-me":
      return "SHARE ME";
    case "connection-profile":
      return "CONNECTION PROFILE";
    default:
      return directoryTitle;
  }
};

export const isNetworkProductOverlayStage = (
  stage: NetworkProductStageId,
): boolean => (
  stage === "share-me"
  || stage === "connection-profile"
);
