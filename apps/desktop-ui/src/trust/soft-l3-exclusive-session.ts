/**
 * Soft L3 exclusive listen session — survives Settings unmount.
 * Soft L3 Fixed / contact mesh soaks need Connected 1/1 while TrustDoor is open.
 */

export const DEFAULT_SOFT_L3_EXCLUSIVE_RELAY_URL = "ws://127.0.0.1:7000";

export type SoftL3ExclusiveSessionPhase = "idle" | "connecting" | "connected" | "error";

export type SoftL3ExclusiveSessionSnapshot = Readonly<{
  phase: SoftL3ExclusiveSessionPhase;
  relayUrl: string;
  error: string | null;
}>;

type Listener = (snapshot: SoftL3ExclusiveSessionSnapshot) => void;

let socket: WebSocket | null = null;
let phase: SoftL3ExclusiveSessionPhase = "idle";
let relayUrl = DEFAULT_SOFT_L3_EXCLUSIVE_RELAY_URL;
let error: string | null = null;
const listeners = new Set<Listener>();

const snapshot = (): SoftL3ExclusiveSessionSnapshot => ({
  phase,
  relayUrl,
  error,
});

const emit = (): void => {
  const next = snapshot();
  if (typeof window !== "undefined") {
    (window as Window & {
      __OBSCUR_SOFT_L3_EXCLUSIVE__?: SoftL3ExclusiveSessionSnapshot;
    }).__OBSCUR_SOFT_L3_EXCLUSIVE__ = next;
  }
  for (const listener of listeners) {
    listener(next);
  }
};

export const getSoftL3ExclusiveSessionSnapshot = (): SoftL3ExclusiveSessionSnapshot => (
  snapshot()
);

export const subscribeSoftL3ExclusiveSession = (listener: Listener): (() => void) => {
  listeners.add(listener);
  listener(snapshot());
  return () => {
    listeners.delete(listener);
  };
};

export const stopSoftL3ExclusiveSession = (): void => {
  const current = socket;
  socket = null;
  if (current) {
    current.onopen = null;
    current.onclose = null;
    current.onerror = null;
    try {
      current.close();
    } catch {
      // ignore
    }
  }
  phase = "idle";
  error = null;
  emit();
};

export const startSoftL3ExclusiveSession = (
  nextRelayUrl: string = DEFAULT_SOFT_L3_EXCLUSIVE_RELAY_URL,
): void => {
  stopSoftL3ExclusiveSession();
  relayUrl = nextRelayUrl.trim() || DEFAULT_SOFT_L3_EXCLUSIVE_RELAY_URL;
  phase = "connecting";
  error = null;
  emit();
  try {
    const next = new WebSocket(relayUrl);
    socket = next;
    next.onopen = () => {
      if (socket !== next) {
        return;
      }
      phase = "connected";
      error = null;
      emit();
    };
    next.onerror = () => {
      if (socket !== next) {
        return;
      }
      error = "Soft L3 exclusive listen failed";
      phase = "error";
      emit();
    };
    next.onclose = () => {
      if (socket !== next) {
        return;
      }
      socket = null;
      phase = phase === "error" ? "error" : "idle";
      emit();
    };
  } catch (err) {
    error = err instanceof Error ? err.message : "Soft L3 exclusive listen failed";
    phase = "error";
    emit();
  }
};
