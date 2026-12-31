/**
 * NVD1 — Network visual-donor Wave 1 (Trust+Groups → Network · pre-V2 directory).
 * ≠ invent aesthetic · ≠ MainShell dump · ≠ Soft L3 invent · ≠ invent Pass.
 */

export const NETWORK_VISUAL_DONOR_WAVE1 = true as const;
export const NETWORK_VISUAL_DONOR_WAVE1_PASS_INVENT = false as const;
export const NETWORK_VISUAL_DONOR_WAVE1_MAIN_SHELL_DUMP = false as const;
export const NETWORK_VISUAL_DONOR_WAVE1_INVENT_AESTHETIC = false as const;

export const NETWORK_VISUAL_DONOR_WAVE1_NAMED_ASK =
  "network visual-donor Wave 1" as const;
export const NETWORK_VISUAL_DONOR_WAVE1_PROOF_GATE =
  "verify:network-visual-donor-wave1" as const;
export const NETWORK_VISUAL_DONOR_WAVE1_OWNER =
  "apps/desktop-ui/src/network/NetworkDoor.tsx" as const;
export const NETWORK_VISUAL_DONOR_WAVE1_STAMP = "nvd1" as const;

export const NETWORK_VISUAL_DONOR_WAVE1_SURFACES = [
  "network-door--nvd1",
  "network-directory-chrome",
  "product-door-tab-network",
] as const;

export type NetworkDirectoryScopeId =
  | "people"
  | "groups"
  | "discovery"
  | "invitations"
  | "blocked"
  | "manage";

export const NETWORK_DIRECTORY_SCOPES: ReadonlyArray<Readonly<{
  id: NetworkDirectoryScopeId;
  label: string;
}>> = [
  { id: "people", label: "All People" },
  { id: "groups", label: "Groups" },
  { id: "discovery", label: "Discovery" },
  { id: "invitations", label: "Invitations" },
  { id: "blocked", label: "Blocked" },
  { id: "manage", label: "Manage" },
] as const;

export const isNetworkTrustScope = (
  scope: NetworkDirectoryScopeId,
): scope is "people" | "invitations" | "blocked" => (
  scope === "people" || scope === "invitations" || scope === "blocked"
);
