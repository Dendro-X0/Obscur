/**
 * U-demo — remaster stranger/demo face.
 * Default ON hides residual Copy/Copy-copy chrome via data-demo-face + CSS.
 * Force off: OBSCUR_REMASTER_COPY_CHROME=1 or OBSCUR_DEMO_FACE=0.
 */

export type RemasterDemoFaceState = Readonly<{
  demoFace: boolean;
  copyChromeVisible: boolean;
  honesty: string;
}>;

const readEnvFlag = (key: string): string | undefined => {
  try {
    const env = (import.meta as ImportMeta & {
      env?: Record<string, string | undefined>;
    }).env;
    return env?.[key];
  } catch {
    return undefined;
  }
};

/** Stranger/demo default — true unless lab forces copy chrome. */
export const isRemasterDemoFace = (): boolean => {
  if (readEnvFlag("OBSCUR_REMASTER_COPY_CHROME") === "1") {
    return false;
  }
  if (readEnvFlag("OBSCUR_DEMO_FACE") === "0") {
    return false;
  }
  return true;
};

export const evaluateRemasterDemoFace = (
  overrides?: Partial<{ demoFace: boolean }>,
): RemasterDemoFaceState => {
  const demoFace = overrides?.demoFace ?? isRemasterDemoFace();
  return {
    demoFace,
    copyChromeVisible: !demoFace,
    honesty: demoFace
      ? "Demo face on · everyday product face · lab tools hidden · Soft L3 invent not claimed · Tor/DHT unsupported this release"
      : "Demo face off · lab copy chrome visible · Soft L3 invent not claimed",
  };
};
