/**
 * A1 — stranger/product face hides quarantine lab proves + cue-copy chrome.
 * Force show: demoFace === false or OBSCUR_QUARANTINE_LAB_CHROME=1.
 * ≠ AV invent · ≠ Soft L3 invent · ≠ delete prove helpers.
 */

export const readQuarantineLabChromeEnabled = (params: Readonly<{
  demoFace?: boolean;
}>): boolean => {
  try {
    const env = (import.meta as ImportMeta & {
      env?: Record<string, string | undefined>;
    }).env;
    if (env?.OBSCUR_QUARANTINE_LAB_CHROME === "1") {
      return true;
    }
  } catch {
    // ignore
  }
  return params.demoFace === false;
};
