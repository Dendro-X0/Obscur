/**
 * K73 / #2149 — D2 W3 fence: remaster DmStore durability · PWA queue/persistence = lab residual.
 * ≠ Soft L3 invent · ≠ Tor Verified · ≠ live home Pass · ≠ MainShell · ≠ PWA delete.
 */

export const K73_REMASTER_DM_DURABILITY_OWNER_PATHS = [
  "apps/desktop-ui/src/messaging/dm-store-ports.ts",
  "apps/desktop-ui/src/messaging/native-dm-store-ports.ts",
  "apps/desktop-ui/src/messaging/wire-t3-send-outbox.ts",
  "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts",
] as const;

export const K73_W3_PERSISTENCE_INVENT_PATHS = [
  "apps/pwa/app/features/messaging/lib/message-queue.ts",
  "apps/pwa/app/features/messaging/services/message-persistence-service.ts",
  "apps/pwa/app/features/messaging/services/messaging-chat-state-ui-mirror.ts",
] as const;

/**
 * Historical: after W3 fence tip advanced to W1.
 * Current tip next after K74 = W4 (see k74-d2-w1-fence / k71 NEXT).
 */
export const K73_D2_NEXT_SUBTRACT_CLASS_ID = "W1" as const;
