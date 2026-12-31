/**
 * Cross-profile CAS blob carrier port (BC / Tauri / composed).
 * Soft L3 / Continuity / DHT Pass invent false.
 */

import type { CasBlobCarrierFrame } from "./cas-blob-carrier-codec";

export type CasBlobCarrierPort = Readonly<{
  kind: "broadcast" | "tauri_event" | "composed" | "other";
  channelName: string;
  publish: (frame: CasBlobCarrierFrame) => void;
  subscribe: (listener: (frame: CasBlobCarrierFrame) => void) => () => void;
  close: () => void;
}>;
