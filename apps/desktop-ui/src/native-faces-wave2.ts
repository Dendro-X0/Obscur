/**
 * NFW2 — Native Faces Wave 2 (Connection Profile · Discovery CRM · profiles cold-start).
 * Protocol-agnostic · messages never invent contacts · ≠ invent Pass.
 */

export const NATIVE_FACES_WAVE2 = true as const;
export const NATIVE_FACES_WAVE2_PASS_INVENT = false as const;
export const NATIVE_FACES_WAVE2_INVENT_CONTACTS = false as const;
export const NATIVE_FACES_WAVE2_SOFT_L3_INVENT = false as const;
export const NATIVE_FACES_WAVE2_MAIN_SHELL_DUMP = false as const;
export const NATIVE_FACES_WAVE2_PROTOCOL_AGNOSTIC = true as const;
  /** Multi-profile Pass — stamped under named ask MPP1b. */
  export const NATIVE_FACES_WAVE2_MULTI_PROFILE_PASS = true as const;
export const NATIVE_FACES_WAVE2_RELAY_DISCOVERY_PASS = false as const;

export const NATIVE_FACES_WAVE2_NAMED_ASK = "native faces Wave 2" as const;
export const NATIVE_FACES_WAVE2_PROOF_GATE = "verify:native-faces-wave2" as const;
export const NATIVE_FACES_WAVE2_OWNER =
  "apps/desktop-ui/src/trust/ConnectionProfilePanel.tsx" as const;
export const NATIVE_FACES_WAVE2_STAMP = "nfw2" as const;

export const NATIVE_FACES_WAVE2_SURFACES = [
  "connection-profile--nfw2",
  "discovery-door--nfw2",
  "auth-profiles-cold-start--nfw2",
  "trust-connection-profile-open",
] as const;

export const CONNECTION_PROFILE_PUBLIC_ONLY =
  "Public profile only until a connection is accepted" as const;

/** Module honesty for contracts / lab chrome — not rendered on the stranger contact sheet. */
export const CONNECTION_PROFILE_NO_INVENT =
  "Messages never invent contacts · Soft L3 invent not claimed" as const;

/** Demo-face contact sheet stamp — laundry demoted off default UI. */
export const CONNECTION_PROFILE_CONTACT_SHEET = true as const;

export type ConnectionProfileCrmState =
  | "stranger"
  | "pending"
  | "trusted"
  | "muted"
  | "blocked";

export const resolveConnectionProfileCrmState = (
  edgeState: string | null | undefined,
): ConnectionProfileCrmState => {
  switch (edgeState) {
    case "pending":
      return "pending";
    case "trusted":
      return "trusted";
    case "muted":
      return "muted";
    case "blocked":
      return "blocked";
    default:
      return "stranger";
  }
};
