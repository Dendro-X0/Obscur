/**
 * K71 / #2147 — D2 PWA dual-owner kill classes (inventory only).
 * Subtract lands in K72+ · ≠ PWA delete this tip · ≠ MainShell dump · ≠ Tor Verified.
 */

export const K71_D2_KILL_CLASSES = [
  {
    id: "W1",
    label: "MessagingProvider",
    paths: [
      "apps/pwa/app/features/messaging/providers/messaging-provider.tsx",
    ],
  },
  {
    id: "W2",
    label: "dm-kernel writes",
    paths: [
      "apps/pwa/app/features/dm-kernel/dm-kernel-write-port.ts",
      "apps/pwa/app/features/dm-kernel/dm-kernel-thread-port.ts",
      "apps/pwa/app/features/dm-kernel/dm-kernel-sidebar-port.ts",
      "apps/pwa/app/features/dm-kernel/dm-kernel-live-bus-match.ts",
    ],
  },
  {
    id: "W3",
    label: "message persistence invent",
    paths: [
      "apps/pwa/app/features/messaging/lib/message-queue.ts",
      "apps/pwa/app/features/messaging/services/message-persistence-service.ts",
      "apps/pwa/app/features/messaging/services/messaging-chat-state-ui-mirror.ts",
    ],
  },
  {
    id: "W4",
    label: "auth-kernel residual",
    paths: [
      "apps/pwa/app/features/auth-kernel/auth-kernel-boot-owner.ts",
      "apps/pwa/app/features/auth-kernel/auth-kernel-provider.tsx",
      "apps/pwa/app/features/auth-kernel/hooks/use-auth-kernel-surface-actions.ts",
    ],
  },
  {
    id: "W5",
    label: "main-shell domain hooks (fence · visual donor only)",
    paths: [
      "apps/pwa/app/features/main-shell/hooks/use-chat-actions.ts",
      "apps/pwa/app/features/main-shell/hooks/use-dm-sync.ts",
      "apps/pwa/app/features/main-shell/hooks/use-chat-view-props.ts",
      "apps/pwa/app/features/main-shell/main-shell.tsx",
    ],
  },
] as const;

/**
 * Maintainer redirect (2026-11-22): stop open-ended U-band as sole NEXT.
 * After K90 B3 Pass + backend complete — freeze exits closed · PARKED bands remain.
 * U-band chrome may ride only when tip explicitly names it.
 */
export const K71_D2_NEXT_SUBTRACT_CLASS_ID = "BACKEND-COMPLETE" as const;

/** K90 — B3 Pass Landed + backend complete claimable (B1–B4 exits). */
export const K71_D2_BACKEND_COMPLETE_STATUS = "k90-b3-pass-and-backend-complete-landed" as const;

/** K88 — B4 Pass Landed from k87 mesh_dual_device operator soak. */
export const K71_D2_B4_PASS_LANDED_STATUS = "k88-b4-pass-landed-from-operator-soak" as const;

/** K87 — OPERATOR-PASS runbook Landed (B4 executed · B3 Pass still owed). */
export const K71_D2_OPERATOR_PASS_RUNBOOK_STATUS = "k87-operator-pass-runbook-landed" as const;

/** K86 — NAMED-ASK-PASS honesty refresh Landed (backend complete still false). */
export const K71_D2_NAMED_ASK_HONESTY_REFRESH_STATUS =
  "k86-named-ask-pass-honesty-refresh-landed" as const;

/** K85 — B4 mesh dual-device operator soak harness Landed (Pass still false). */
export const K71_D2_B4_MESH_OPERATOR_HARNESS_STATUS =
  "k85-b4-mesh-dual-device-operator-harness-landed" as const;

/** K84 — B4 mesh Soft L3 schedule L2 soak harness Landed (Pass still false). */
export const K71_D2_B4_L2_HARNESS_STATUS = "k84-b4-mesh-soft-l3-schedule-l2-harness-landed" as const;

/** K83 — B3 L3 unlocked-native operator soak harness Landed (Pass still false). */
export const K71_D2_B3_L3_OPERATOR_SOAK_STATUS = "k83-b3-l3-operator-soak-harness-landed" as const;

/** K82 — B3 L3 unlocked-native named-ask charter Landed (Pass still false). */
export const K71_D2_B3_L3_CHARTER_STATUS = "k82-b3-l3-unlocked-native-named-ask-charter-landed" as const;

/** K81 — B3 live home L2 soak harness Landed (Pass still false). */
export const K71_D2_B3_L2_HARNESS_STATUS = "k81-b3-live-home-l2-harness-landed" as const;

/** K80 — NAMED-ASK-PASS inventory / backend-complete honesty Landed. */
export const K71_D2_NAMED_ASK_PASS_INVENTORY_STATUS = "k80-named-ask-pass-inventory-landed" as const;

/** K78 — B3 live home named-ask charter Landed (Pass still false). */
export const K71_D2_B3_CHARTER_STATUS = "k78-b3-live-home-named-ask-charter-landed" as const;

/** K79 — B4 mesh Soft L3 schedule named-ask charter Landed (Pass still false). */
export const K71_D2_B4_CHARTER_STATUS = "k79-b4-mesh-soft-l3-named-ask-charter-landed" as const;

/** K77 — freeze B2 closed (remaster-only stranger face + W1–W5 lab fenced). */
export const K71_D2_B2_CLOSE_STATUS = "k77-remaster-only-stranger-face-landed" as const;

/** K72 — W2 write-port fenced as lab residual (not remaster stranger owner). */
export const K71_D2_W2_FENCE_STATUS = "k72-fenced-lab-residual" as const;

/** K73 — W3 persistence invent fenced as lab residual. */
export const K71_D2_W3_FENCE_STATUS = "k73-fenced-lab-residual" as const;

/** K74 — W1 MessagingProvider fenced as lab residual. */
export const K71_D2_W1_FENCE_STATUS = "k74-fenced-lab-residual" as const;

/** K75 — W4 auth-kernel residual fenced as lab residual. */
export const K71_D2_W4_FENCE_STATUS = "k75-fenced-lab-residual" as const;

/** K76 — W5 main-shell domain hooks fenced as visual-donor / lab residual. */
export const K71_D2_W5_FENCE_STATUS = "k76-fenced-visual-donor-lab-residual" as const;

export const K71_D2_ORDERED_BATCHES = [
  "K72 W2 dm-kernel write-port",
  "K73 W3 message persistence invent",
  "K74 W1 MessagingProvider mutations",
  "K75 W4 auth-kernel residual",
  "K76 W5 main-shell domain hooks fence",
] as const;
