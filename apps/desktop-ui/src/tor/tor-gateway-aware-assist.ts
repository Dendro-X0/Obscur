/**
 * R6e2 — gateway-aware Tor assist decision (Cut E2).
 * Auto-advance R6k once per apply on error / prolonged not_ready · ≠ Tor Verified · ≠ Ready invent.
 */

import type { TorAssistStep } from "./tor-connection-assist";
import type { TorPreference, TorRuntimePhase } from "./tor-honesty";

export const DEFAULT_GATEWAY_AWARE_NOT_READY_MS = 8_000;
export const DEFAULT_GATEWAY_AWARE_ERROR_MS = 500;
export const DEFAULT_GATEWAY_AWARE_POLL_MS = 2_000;

export type GatewayAwareAssistWatch = Readonly<{
  applyId: string;
  armedAtMs: number;
  assistStep: TorAssistStep;
  /** When equal to applyId, this apply already consumed its one auto-advance. */
  advancedForApplyId: string | null;
}>;

export type GatewayAwareAssistAction = "advance" | "wait" | "clear" | "hold";

export type GatewayAwareAssistDecision = Readonly<{
  action: GatewayAwareAssistAction;
  reason: string;
  honesty: string;
}>;

export type EvaluateGatewayAwareAssistInput = Readonly<{
  preference: TorPreference;
  phase: TorRuntimePhase;
  watch: GatewayAwareAssistWatch | null;
  nowMs: number;
  /** R6e3 — E2 auto-advance only while automatic bridges toggle is on. */
  automaticBridgesEnabled?: boolean;
  notReadyMs?: number;
  errorMs?: number;
}>;

const honesty = (body: string): string => (
  `${body} · ≠ Tor Verified · ≠ Ready`
);

/** Map runtime phase → prolonged-not-ready class (starting + unavailable when opt-in). */
export const phaseIsProlongedNotReadyClass = (phase: TorRuntimePhase): boolean => (
  phase === "starting" || phase === "unavailable"
);

export const evaluateGatewayAwareAssist = (
  input: EvaluateGatewayAwareAssistInput,
): GatewayAwareAssistDecision => {
  const notReadyMs = input.notReadyMs ?? DEFAULT_GATEWAY_AWARE_NOT_READY_MS;
  const errorMs = input.errorMs ?? DEFAULT_GATEWAY_AWARE_ERROR_MS;
  const watch = input.watch;

  if (input.automaticBridgesEnabled === false) {
    return {
      action: "clear",
      reason: "automatic_bridges_off",
      honesty: honesty("Auto-assist cleared · automatic bridges off"),
    };
  }

  if (!watch) {
    return {
      action: "hold",
      reason: "no_watch",
      honesty: honesty("Auto-assist idle · turn on Use automatic bridges or Try bridges for me"),
    };
  }

  if (input.preference !== "on") {
    return {
      action: "clear",
      reason: "preference_off",
      honesty: honesty("Auto-assist cleared · Tor preference off"),
    };
  }

  if (input.phase === "ready") {
    return {
      action: "clear",
      reason: "phase_ready",
      honesty: honesty(
        "Auto-assist cleared · gateway reports ready · still not a Verified soak",
      ),
    };
  }

  if (watch.advancedForApplyId === watch.applyId) {
    return {
      action: "hold",
      reason: "already_advanced_this_apply",
      honesty: honesty("Auto-assist hold · already advanced once for this apply"),
    };
  }

  const elapsed = Math.max(0, input.nowMs - watch.armedAtMs);

  if (input.phase === "error" && elapsed >= errorMs) {
    return {
      action: "advance",
      reason: "phase_error",
      honesty: honesty(
        "Auto-assist · gateway error · advancing bridge preset once",
      ),
    };
  }

  if (phaseIsProlongedNotReadyClass(input.phase) && elapsed >= notReadyMs) {
    return {
      action: "advance",
      reason: input.phase === "unavailable" ? "phase_unavailable_prolonged" : "phase_not_ready_prolonged",
      honesty: honesty(
        "Auto-assist · bootstrap stuck / unavailable · advancing bridge preset once",
      ),
    };
  }

  return {
    action: "wait",
    reason: `waiting_${input.phase}`,
    honesty: honesty(
      `Auto-assist watching · phase ${input.phase} · elapsed ${Math.floor(elapsed / 1000)}s`,
    ),
  };
};

export const createGatewayAwareAssistApplyId = (nowMs: number = Date.now()): string => (
  `tor-assist-apply-${nowMs}`
);

export const armGatewayAwareAssistWatch = (params: Readonly<{
  applyId: string;
  armedAtMs: number;
  assistStep: TorAssistStep;
  previous?: GatewayAwareAssistWatch | null;
}>): GatewayAwareAssistWatch => ({
  applyId: params.applyId,
  armedAtMs: params.armedAtMs,
  assistStep: params.assistStep,
  advancedForApplyId: params.previous?.advancedForApplyId ?? null,
});

export const markGatewayAwareAssistAdvanced = (
  watch: GatewayAwareAssistWatch,
): GatewayAwareAssistWatch => ({
  ...watch,
  advancedForApplyId: watch.applyId,
});
