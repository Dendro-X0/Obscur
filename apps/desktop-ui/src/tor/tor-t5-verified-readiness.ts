/**
 * T5 A+B+C Tor Verified readiness · L1 matrix only.
 * Gateway Ready alone ≠ Verified · PARKED host must keep claimable false.
 */

export type TorT5GateResult =
  | "Pass"
  | "Fail"
  | "Blocked"
  | "Skip"
  | "NotRun"
  | "Incomplete";

export type TorT5VerifiedEvidence = Readonly<{
  aHonesty: TorT5GateResult;
  bClearnetOff: TorT5GateResult;
  cStickyOpen: TorT5GateResult;
  /** Prefer onion; lab sticky must not alone unlock Verified. */
  cPath?: "onion" | "lab" | "none";
}>;

export type TorT5VerifiedReadiness = Readonly<{
  aPass: boolean;
  bPass: boolean;
  cPass: boolean;
  torVerifiedClaimable: boolean;
  classification: "Pass" | "Incomplete" | "Blocked";
  detail: string;
}>;

const isPass = (gate: TorT5GateResult): boolean => gate === "Pass";

/**
 * Evaluate T5 matrix. Verified only when A+B+C Pass and C path is onion
 * (lab sticky alone is Incomplete · ≠ invent Verified).
 */
export const evaluateTorT5VerifiedReadiness = (
  evidence: TorT5VerifiedEvidence,
): TorT5VerifiedReadiness => {
  const aPass = isPass(evidence.aHonesty);
  const bPass = isPass(evidence.bClearnetOff);
  const cPath = evidence.cPath ?? "none";
  const cPass = isPass(evidence.cStickyOpen) && cPath === "onion";
  const anyBlocked = (
    evidence.aHonesty === "Blocked"
    || evidence.bClearnetOff === "Blocked"
    || evidence.cStickyOpen === "Blocked"
  );

  if (aPass && bPass && cPass) {
    return {
      aPass,
      bPass,
      cPass,
      torVerifiedClaimable: true,
      classification: "Pass",
      detail: "T5 A+B+C Pass · Tor Verified claimable · stamp handoff separately",
    };
  }

  if (anyBlocked) {
    return {
      aPass,
      bPass,
      cPass,
      torVerifiedClaimable: false,
      classification: "Blocked",
      detail:
        "T5 Blocked — PARKED/network/operator gap · ≠ invent Tor Verified · "
        + `A=${evidence.aHonesty} B=${evidence.bClearnetOff} C=${evidence.cStickyOpen}/${cPath}`,
    };
  }

  return {
    aPass,
    bPass,
    cPass,
    torVerifiedClaimable: false,
    classification: "Incomplete",
    detail:
      "T5 Incomplete — A+B+C not all Pass · gateway Ready alone ≠ Verified · "
      + `A=${evidence.aHonesty} B=${evidence.bClearnetOff} C=${evidence.cStickyOpen}/${cPath}`,
  };
};

/** Evidence retained after R6l/R6m continue — desktop A/B/C not run · Verified PARKED. */
export const CURRENT_T5_CONTINUE_EVIDENCE: TorT5VerifiedEvidence = {
  aHonesty: "Blocked",
  bClearnetOff: "Blocked",
  cStickyOpen: "Blocked",
  cPath: "none",
};

/**
 * Unpark named-ask attempt (2026-11-27) — gateway Ready class Pass retained elsewhere;
 * desktop A/B/C still Incomplete · torVerifiedClaimable stays false.
 */
export const CURRENT_T5_UNPARK_EVIDENCE: TorT5VerifiedEvidence = {
  aHonesty: "NotRun",
  bClearnetOff: "NotRun",
  cStickyOpen: "Blocked",
  cPath: "none",
};

/** Desktop vite continue — unlock blocked · Settings unreachable · claimable false. */
export const CURRENT_T5_DESKTOP_ABC_EVIDENCE: TorT5VerifiedEvidence = {
  aHonesty: "Blocked",
  bClearnetOff: "Blocked",
  cStickyOpen: "Blocked",
  cPath: "none",
};

	/**
	 * Packaged A+B+C (2026-11-30) —
	 * A Pass · B Pass (native connect_relay wss://nos.lol · Tor OFF) ·
	 * C Pass sticky onion (Docker HS + lab obfs4 · host gateway Ready) ·
	 * torVerifiedClaimable true after handoff stamp.
	 */
	export const CURRENT_T5_PACKAGED_ABC_EVIDENCE: TorT5VerifiedEvidence = {
	  aHonesty: "Pass",
	  bClearnetOff: "Pass",
	  cStickyOpen: "Pass",
	  cPath: "onion",
	};
