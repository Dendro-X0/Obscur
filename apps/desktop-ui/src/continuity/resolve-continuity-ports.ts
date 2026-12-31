/**
 * Cut 8.3 / hub CX — prefer vite Continuity ports whenever lab stubs
 * are not forced. Vite M1/M5 run without Tauri (browser stranger export/enroll).
 * Lab Continuity refuse only when OBSCUR_DESKTOP_UI_LAB_STUBS=1.
 * ≠ Continuity Pass · dual-device L2 still owed.
 */

import type { DesktopUiAdapterSource } from "../runtime/desktop-ui-adapter-selection";
import type { ContinuityPorts } from "./ports";

export type ContinuityPortSource = DesktopUiAdapterSource;

export type ResolveContinuityPortsParams = Readonly<{
  /** Retained for call-site compatibility · Continuity selection ignores host (hub CX). */
  isNativeRuntime: boolean;
  /** Explicit CI/lab force — OBSCUR_DESKTOP_UI_LAB_STUBS=1 */
  forceLabStubs?: boolean;
  labPorts: ContinuityPorts;
  nativePorts: ContinuityPorts;
}>;

export type ResolvedContinuityPorts = Readonly<{
  ports: ContinuityPorts;
  source: ContinuityPortSource;
}>;

export const resolveDesktopUiContinuityPorts = (
  params: ResolveContinuityPortsParams,
): ResolvedContinuityPorts => {
  const source: ContinuityPortSource = params.forceLabStubs === true
    ? "lab"
    : "native";
  return {
    source,
    ports: source === "lab" ? params.labPorts : params.nativePorts,
  };
};
