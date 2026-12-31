/// <reference types="vite/client" />

/** vodozemac wasm tip — Vite alias to pkg-web .wasm asset URL. */
declare module "@obscur/vodozemac-wasm-bg?url" {
  const wasmUrl: string;
  export default wasmUrl;
}

interface ImportMetaEnv {
  readonly OBSCUR_DESKTOP_UI_LAB_STUBS?: string;
  /** R3c — opt-in browser WebRTC VoicePorts (lab remains CI default). */
  readonly OBSCUR_DESKTOP_UI_WEBRTC_VOICE?: string;
  readonly OBSCUR_PRIVATE_DC_BASE_URL?: string;
  readonly OBSCUR_PRIVATE_DC_BEARER_TOKEN?: string;
  /** Matrix promote lab prefill · from apps/pwa/.env.local via vite envDir. */
  readonly OBSCUR_MATRIX_HS_URL?: string;
  readonly OBSCUR_MATRIX_USER?: string;
  readonly OBSCUR_MATRIX_ACCESS_TOKEN?: string;
  readonly OBSCUR_MATRIX_ROOM_ID?: string;
  readonly OBSCUR_MATRIX_PASSWORD?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
