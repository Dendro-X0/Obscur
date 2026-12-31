/**
 * K72 / #2148 — D2 W2 fence: remaster-only DM send owner · write-port = lab residual.
 * ≠ Soft L3 invent · ≠ Tor Verified · ≠ live home Pass · ≠ MainShell · ≠ PWA delete.
 */

export const K72_REMASTER_DM_SEND_OWNER_PATHS = [
  "apps/desktop-ui/src/messaging/dm-store-ports.ts",
  "apps/desktop-ui/src/messaging/native-dm-store-ports.ts",
  "apps/desktop-ui/src/messaging/wire-t3-send-outbox.ts",
  "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx",
  "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts",
] as const;

export const K72_W2_WRITE_PORT_PATH =
  "apps/pwa/app/features/dm-kernel/dm-kernel-write-port.ts" as const;

/** PWA callers that still invent via write-port — W3+ shrinks these. */
export const K72_W2_LAB_RESIDUAL_CALLER_PATHS = [
  "apps/pwa/app/features/messaging/services/message-persistence-service.ts",
  "apps/pwa/app/features/groups/services/community-dm-invite-pipeline.ts",
  "apps/pwa/app/features/account-sync/services/native-sqlite-backup-evidence.ts",
  "apps/pwa/app/features/messaging/services/native-dm-sqlite-write-probe.ts",
] as const;

/**
 * Historical: after W2 fence tip advanced to W3.
 * Current tip next after K73 = W1 (see k73-d2-w3-fence / k71 NEXT).
 */
export const K72_D2_NEXT_SUBTRACT_CLASS_ID = "W3" as const;
