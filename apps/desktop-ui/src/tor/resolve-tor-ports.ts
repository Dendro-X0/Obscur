/**
 * R6d2 — prefer gateway Tor ports unless lab stubs forced.
 * ≠ Tor Verified.
 */

import { createGatewayTorPorts } from "./gateway-tor-ports";
import { createLabTorPorts } from "./lab-tor-ports";
import type { TorPorts } from "./ports";

export type ResolveTorPortsParams = Readonly<{
  profileId: string;
  forceLabStubs?: boolean;
  gatewayBaseUrl?: string;
  fetchImpl?: typeof fetch;
}>;

export type ResolvedTorPorts = Readonly<{
  ports: TorPorts;
  source: "lab" | "gateway";
}>;

export const resolveDesktopUiTorPorts = (
  params: ResolveTorPortsParams,
): ResolvedTorPorts => {
  // Explicit false wins over env so tests can assert gateway path.
  const nodeEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
  const forceLab = params.forceLabStubs === true
    || (params.forceLabStubs !== false
      && nodeEnv?.OBSCUR_DESKTOP_UI_LAB_STUBS === "1");
  if (forceLab) {
    return {
      source: "lab",
      ports: createLabTorPorts({ profileId: params.profileId }),
    };
  }
  return {
    source: "gateway",
    ports: createGatewayTorPorts({
      profileId: params.profileId,
      gatewayBaseUrl: params.gatewayBaseUrl
        ?? nodeEnv?.OBSCUR_TOR_GATEWAY_URL,
      fetchImpl: params.fetchImpl,
    }),
  };
};
