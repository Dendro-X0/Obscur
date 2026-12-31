/**
 * R6d1 / R6e — remaster Tor ports (preference + status + bridges).
 * ≠ Tor Verified · lab must not fake Ready.
 */

import type {
  TorHonestySnapshot,
  TorPreference,
  TorRuntimePhase,
} from "./tor-honesty";
import type { TorBridgesConfig } from "./tor-bridges";

export type TorStatusSnapshot = Readonly<{
  preference: TorPreference;
  phase: TorRuntimePhase;
  honesty: TorHonestySnapshot;
  socks?: string;
  detail?: string;
}>;

export type TorPorts = Readonly<{
  getPreference: () => TorPreference;
  setPreference: (preference: TorPreference) => TorStatusSnapshot;
  getStatus: () => TorStatusSnapshot;
  /** Lab/native refresh; may no-op when unavailable. */
  refreshStatus: () => Promise<TorStatusSnapshot>;
  /** R6e — bridge paste store · ≠ Tor Verified. */
  getBridges: () => TorBridgesConfig;
  setBridges: (config: TorBridgesConfig) => TorBridgesConfig;
}>;
