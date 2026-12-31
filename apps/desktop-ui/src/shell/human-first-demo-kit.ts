/**
 * HFR5 — human-first remaster demo-kit catalog.
 * L1 locks kit paths + HFR verify ladder · ≠ invent operatorColdRunPass / packagedDemo Pass.
 */

export const HUMAN_FIRST_DEMO_KIT_VERSION = "hfr5" as const;

export const HUMAN_FIRST_DEMO_KIT_DOCS = [
  "docs/assets/demo/human-first-remaster-2026-12/README.md",
  "docs/assets/demo/human-first-remaster-2026-12/presenter-checklist.md",
  "docs/assets/demo/human-first-remaster-2026-12/presenter-vo-brief.md",
  "docs/assets/demo/human-first-remaster-2026-12/pre-demo-validation.md",
] as const;

export const HUMAN_FIRST_HFR_VERIFY_LADDER = [
  "verify:human-first-remaster-hfr1",
  "verify:human-first-remaster-hfr2",
  "verify:human-first-remaster-hfr3",
  "verify:human-first-remaster-hfr4",
  "verify:human-first-remaster-hfr5",
  "verify:human-first-remaster-hfr6",
  "verify:human-first-remaster-hfr7",
  "verify:human-first-remaster-hfr8",
  "verify:human-first-remaster-hfr9",
  "verify:human-first-remaster-hfr10",
  "verify:human-first-remaster-hfr11",
  "verify:human-first-remaster-hfr12",
  "verify:human-first-remaster-hfr13",
  "verify:human-first-remaster-hfr14",
  "verify:human-first-remaster-hfr15",
  "verify:human-first-remaster-hfr16",
  "verify:human-first-remaster-hfr17",
  "verify:human-first-remaster-hfr18",
  "verify:human-first-remaster-hfr19",
  "verify:human-first-remaster-hfr20",
  "verify:human-first-remaster-hfr21",
  "verify:human-first-remaster-hfr22",
  "verify:human-first-remaster-hfr23",
  "verify:human-first-remaster-hfr24",
  "verify:human-first-remaster-hfr25",
  "verify:human-first-remaster-hfr26",
  "verify:human-first-remaster-hfr27",
  "verify:human-first-remaster-hfr28",
  "verify:human-first-remaster-hfr29",
  "verify:human-first-remaster-hfr30",
  "verify:human-first-remaster-hfr31",
  "verify:human-first-remaster-hfr32",
  "verify:human-first-remaster-hfr33",
  "verify:human-first-remaster-hfr34",
] as const;

export const HUMAN_FIRST_DEMO_NON_CLAIMS = [
  "Soft L3 Fixed invent",
  "Tor Moat / TB parity invent",
  "Matrix promote Olm/E2EE invent",
  "Continuity Pass invent",
  "SFU video Pass",
  "Company-DC Verified invent",
  "production DHT Pass",
  "GA without deferrals invent",
  "MainShell product face",
] as const;

export type HumanFirstDemoKitInput = Readonly<{
  demoFaceDefaultOn: boolean;
}>;

export type HumanFirstDemoKitReadiness = Readonly<{
  version: typeof HUMAN_FIRST_DEMO_KIT_VERSION;
  demoFaceDefaultOn: boolean;
  kitDocs: ReadonlyArray<string>;
  verifyLadder: ReadonlyArray<string>;
  nonClaims: ReadonlyArray<string>;
  /** Operator eyes on tagged build — never true from L1 alone. */
  operatorTaggedBuildValidateOwed: true;
  packagedDemoClaimable: false;
  operatorColdRunPass: false;
  honesty: string;
}>;

export const evaluateHumanFirstDemoKit = (
  input: HumanFirstDemoKitInput,
): HumanFirstDemoKitReadiness => ({
  version: HUMAN_FIRST_DEMO_KIT_VERSION,
  demoFaceDefaultOn: input.demoFaceDefaultOn,
  kitDocs: [...HUMAN_FIRST_DEMO_KIT_DOCS],
  verifyLadder: [...HUMAN_FIRST_HFR_VERIFY_LADDER],
  nonClaims: [...HUMAN_FIRST_DEMO_NON_CLAIMS],
  operatorTaggedBuildValidateOwed: true,
  packagedDemoClaimable: false,
  operatorColdRunPass: false,
  honesty: input.demoFaceDefaultOn
    ? "HFR5 demo kit · everyday remaster face · lab soak hidden · tagged-build operator validate owed · Pass invent false"
    : "HFR5 demo kit · demo face off (lab) · tagged-build operator validate owed · Pass invent false",
});
