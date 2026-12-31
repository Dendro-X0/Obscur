/**
 * B1 / BATCH B — single operator QA ladder (cheap gate + optional full D1 family).
 * ≠ invent D1.28 · ≠ packagedDemo Pass · ≠ operatorColdRunPass · ≠ Tor Verified.
 *
 * PACKAGED_DEMO_VERIFY_LADDER stays authoritative for historical D1.n contracts.
 */

export type OperatorQaLadderStep = Readonly<{
  id: string;
  script: string;
  label: string;
}>;

/** Default BATCH B cheap retained-green gate (fast L1). */
export const OPERATOR_QA_CHEAP_LADDER: ReadonlyArray<OperatorQaLadderStep> = [
  { id: "d1", script: "verify:d1", label: "D1 packaged demo readiness contracts" },
  { id: "d1-cold", script: "verify:d1-cold", label: "D1.1 operator cold-run contracts" },
  {
    id: "a1",
    script: "verify:a1-quarantine-product-face",
    label: "BATCH A quarantine product face",
  },
  {
    id: "a2",
    script: "verify:a2-trust-settings-lab-panel",
    label: "BATCH A Soft L3 lab panels",
  },
  {
    id: "a3",
    script: "verify:a3-settings-daily-product-face",
    label: "BATCH A settings daily face",
  },
  {
    id: "a4",
    script: "verify:a4-files-trust-lab-chrome",
    label: "BATCH A files/trust lab chrome",
  },
  { id: "m1e", script: "verify:m1e", label: "M1e stranger journey L1" },
  {
    id: "m6a",
    script: "verify:m6a-platform-adapter-kit",
    label: "M6a platform adapter kit",
  },
  {
    id: "m6b",
    script: "verify:m6b-platform-naming",
    label: "M6b platform naming",
  },
] as const;

/** Optional full historical D1 family (slow). */
export const OPERATOR_QA_FULL_LADDER_SCRIPT = "verify:demo-ladder" as const;

export const OPERATOR_QA_NON_CLAIMS: ReadonlyArray<string> = [
  "D1.28 invent",
  "packagedDemo Pass invent",
  "operatorColdRunPass invent",
  "Tor Verified",
  "Matrix promote",
  "productionDhtPass",
  "SDK Pass invent",
  "Full Release green invent",
  "MainShell dump",
] as const;

export const operatorQaCheapScriptNames = (): ReadonlyArray<string> => (
  OPERATOR_QA_CHEAP_LADDER.map((step) => step.script)
);

export const describeOperatorQaLadderHonesty = (): string => (
  "Operator QA cheap ladder · D1 family consolidated · BATCH A+M6+M1e retained · "
  + "packaged demo Pass not claimed · operatorColdRunPass false · ≠ D1.28"
);
