/**
 * AS4b — sole remaster resolve path for Plane A account-state sync ports.
 */

import {
  detectDesktopUiNativeRuntime,
  readDesktopUiLabStubsForced,
} from "../runtime/desktop-ui-adapter-selection";
import type { AccountSpineSyncPorts } from "./ports";
import {
  ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
  ACCOUNT_SPINE_SYNC_AS4_STAMP,
} from "../account-spine-sync-as4";

export type ResolveAccountSpineSyncPortsParams = Readonly<{
  isNativeRuntime?: boolean;
  forceLabStubs?: boolean;
  labPorts: AccountSpineSyncPorts;
  nativePorts: AccountSpineSyncPorts;
}>;

export type AccountSpineSyncResolved = Readonly<{
  ports: AccountSpineSyncPorts;
  source: "lab" | "native";
  planeAAccountSync: true;
  stamp: typeof ACCOUNT_SPINE_SYNC_AS4_STAMP;
  claimable: boolean;
  remoteSyncPassInvent: false;
}>;

export const resolveAccountSpineSyncPorts = (
  params: ResolveAccountSpineSyncPortsParams,
): AccountSpineSyncResolved => {
  const forceLab = params.forceLabStubs ?? readDesktopUiLabStubsForced();
  const isNative = params.isNativeRuntime ?? detectDesktopUiNativeRuntime();
  const useLab = forceLab || !isNative;
  return {
    ports: useLab ? params.labPorts : params.nativePorts,
    source: useLab ? "lab" : "native",
    planeAAccountSync: true,
    stamp: ACCOUNT_SPINE_SYNC_AS4_STAMP,
    claimable: ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
    remoteSyncPassInvent: false,
  };
};
