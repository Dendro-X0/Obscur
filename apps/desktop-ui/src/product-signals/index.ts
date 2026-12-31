export type { ProductSignalsPorts } from "./ports";
export { createLabProductSignalsPorts } from "./lab-product-signals-ports";
export { createNativeProductSignalsPorts } from "./native-product-signals-ports";
export {
  createLabPeerSignalsWirePorts,
  resetLabPeerSignalsWireBus,
  type PeerSignalsWirePorts,
} from "./lab-peer-signals-wire-ports";
export { attachTrustedPeerSignalsCarrier } from "./attach-trusted-peer-signals-carrier";
export {
  runTps1cDualPeerSignalsProof,
  TPS1C_DUAL_PEER_PROOF_KIND,
  type Tps1cDualPeerProofResult,
} from "./dual-peer-signals-proof";
export {
  resolveDesktopUiProductSignalsPorts,
  type ResolveProductSignalsPortsParams,
  type ResolvedProductSignalsPorts,
} from "./resolve-product-signals-ports";
