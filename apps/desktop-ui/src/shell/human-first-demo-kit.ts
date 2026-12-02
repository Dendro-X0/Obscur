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
] as const;

export const HUMAN_FIRST_DEMO_NON_CLAIMS = [
  "Soft L3 Fixed invent",
  "Tor Verified",
  "Matrix promote Pass",
  "Continuity Pass invent",
  "SFU video Pass",
  "production DHT Pass",
  "fully featured GA",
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
