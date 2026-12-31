/**
 * HFR17 — Trust rows + add/invite dialog (P2).
 * ≠ Soft L3 / Continuity / SFU / Olm Pass invent · ≠ legacy shell dump.
 */

export const HUMAN_FIRST_HFR17 = true as const;
export const HUMAN_FIRST_HFR17_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR17_MAIN_SHELL_DUMP = false as const;

export const HUMAN_FIRST_HFR17_NAMED_ASK = "human-first-remaster HFR17" as const;
export const HUMAN_FIRST_HFR17_PROOF_GATE = "verify:human-first-remaster-hfr17" as const;
export const HUMAN_FIRST_HFR17_OWNER =
  "apps/desktop-ui/src/trust/TrustContactRow.tsx" as const;
export const HUMAN_FIRST_HFR17_STAMP = "hfr17" as const;

export type TrustScopeId = "people" | "invitations" | "blocked";

export const HUMAN_FIRST_HFR17_SCOPES: ReadonlyArray<Readonly<{
  id: TrustScopeId;
  label: string;
}>> = [
  { id: "people", label: "People" },
  { id: "invitations", label: "Invitations" },
  { id: "blocked", label: "Blocked" },
] as const;

export const trustEdgeStatePill = (state: string): string => {
  switch (state) {
    case "trusted":
      return "TRUSTED";
    case "pending":
      return "PENDING";
    case "muted":
      return "MUTED";
    case "blocked":
      return "BLOCKED";
    default:
      return state.toUpperCase();
  }
};
