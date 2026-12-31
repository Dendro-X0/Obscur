/**
 * NP1 — remaster product-visual native-perf budgets (L1).
 * Measured floors from LH1 / LH2 / CSS1 / PTH1 / CV1 with headroom.
 * ≠ invent native-perf N1/N2 Pass · ≠ 10k · ≠ IPC soak · ≠ Soft L3 · ≠ MainShell.
 */

export const NP1_VISUAL_STAMP = "np1" as const;

/** Auth entry JS ceiling — LH1 measured ~461KB (index + react-vendor + ui-kit). */
export const BUDGET_AUTH_ENTRY_JS_KB = 550;

/** PrivateTrustHome chunk ceiling — CV1 measured ~103KB (PTH1 was ~877KB). */
export const BUDGET_PRIVATE_TRUST_HOME_JS_KB = 200;

/** Source styles.css ceiling — CSS1 measured ~49KB. */
export const BUDGET_STYLES_SOURCE_KB = 80;

/** Dist CSS asset ceiling — CSS1 measured ~106KB. */
export const BUDGET_DIST_CSS_KB = 150;

/** Lab Lighthouse auth category floors — LH2 measured 100 each. */
export const BUDGET_LH_AUTH_CATEGORY_FLOOR = 90;

export type NativePerfBudgetRow = Readonly<{
  id: string;
  signal: string;
  kind: "ceiling_kb" | "floor_score";
  budget: number;
  measured: number;
  sourceTip: string;
}>;

export const NATIVE_PERF_BUDGET_ROWS: ReadonlyArray<NativePerfBudgetRow> = [
  {
    id: "authEntryJsKb",
    signal: "Auth entry JS (index + react-vendor + ui-kit)",
    kind: "ceiling_kb",
    budget: BUDGET_AUTH_ENTRY_JS_KB,
    measured: 461,
    sourceTip: "LH1",
  },
  {
    id: "privateTrustHomeJsKb",
    signal: "PrivateTrustHome*.js",
    kind: "ceiling_kb",
    budget: BUDGET_PRIVATE_TRUST_HOME_JS_KB,
    measured: 102.8,
    sourceTip: "CV1",
  },
  {
    id: "stylesSourceKb",
    signal: "apps/desktop-ui/src/styles.css",
    kind: "ceiling_kb",
    budget: BUDGET_STYLES_SOURCE_KB,
    measured: 49,
    sourceTip: "CSS1",
  },
  {
    id: "distCssKb",
    signal: "Built CSS asset",
    kind: "ceiling_kb",
    budget: BUDGET_DIST_CSS_KB,
    measured: 106,
    sourceTip: "CSS1",
  },
  {
    id: "lhAuthPerformance",
    signal: "Lab LH Performance (auth)",
    kind: "floor_score",
    budget: BUDGET_LH_AUTH_CATEGORY_FLOOR,
    measured: 100,
    sourceTip: "LH2",
  },
  {
    id: "lhAuthAccessibility",
    signal: "Lab LH Accessibility (auth)",
    kind: "floor_score",
    budget: BUDGET_LH_AUTH_CATEGORY_FLOOR,
    measured: 100,
    sourceTip: "LH2",
  },
  {
    id: "lhAuthBestPractices",
    signal: "Lab LH Best Practices (auth)",
    kind: "floor_score",
    budget: BUDGET_LH_AUTH_CATEGORY_FLOOR,
    measured: 100,
    sourceTip: "LH2",
  },
  {
    id: "lhAuthSeo",
    signal: "Lab LH SEO (auth)",
    kind: "floor_score",
    budget: BUDGET_LH_AUTH_CATEGORY_FLOOR,
    measured: 100,
    sourceTip: "LH2",
  },
];

export const withinCeilingKb = (measuredKb: number, ceilingKb: number): boolean => (
  measuredKb <= ceilingKb
);

export const meetsFloorScore = (measured: number, floor: number): boolean => (
  measured >= floor
);
