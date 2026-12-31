/**
 * R9a — in-memory dual-profile lifecycle bus (lab Soft L3 peer notify).
 * ≠ Soft L3 Fixed · ≠ live Soft L3 mesh.
 */

export type TrustLifecycleHandler = (plaintext: string) => void | Promise<void>;

export type TrustLifecycleBus = Readonly<{
  publish: (toPubkey: string, plaintext: string) => Promise<void>;
  subscribe: (selfPubkey: string, handler: TrustLifecycleHandler) => () => void;
}>;

export const createLabTrustLifecycleBus = (): TrustLifecycleBus => {
  const handlers = new Map<string, Set<TrustLifecycleHandler>>();

  return {
    publish: async (toPubkey, plaintext) => {
      const key = toPubkey.trim().toLowerCase();
      const set = handlers.get(key);
      if (!set) {
        return;
      }
      await Promise.all([...set].map((handler) => Promise.resolve(handler(plaintext))));
    },
    subscribe: (selfPubkey, handler) => {
      const key = selfPubkey.trim().toLowerCase();
      let set = handlers.get(key);
      if (!set) {
        set = new Set();
        handlers.set(key, set);
      }
      set.add(handler);
      return () => {
        set?.delete(handler);
        if (set && set.size === 0) {
          handlers.delete(key);
        }
      };
    },
  };
};
