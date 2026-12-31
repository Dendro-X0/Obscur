/**
 * K75 / #2151 — D2 W4 fence: remaster Auth/Session stores · auth-kernel = lab residual.
 * ≠ Soft L3 invent · ≠ Tor Verified · ≠ live home Pass · ≠ MainShell · ≠ dual_login invent · ≠ PWA delete.
 */

export const K75_REMASTER_AUTH_OWNER_PATHS = [
  "apps/desktop-ui/src/auth/auth-store-ports.ts",
  "apps/desktop-ui/src/auth/session-store-ports.ts",
  "apps/desktop-ui/src/auth/native-auth-store-ports.ts",
  "apps/desktop-ui/src/auth/native-session-store-ports.ts",
] as const;

export const K75_W4_AUTH_KERNEL_RESIDUAL_PATHS = [
  "apps/pwa/app/features/auth-kernel/auth-kernel-boot-owner.ts",
  "apps/pwa/app/features/auth-kernel/auth-kernel-provider.tsx",
  "apps/pwa/app/features/auth-kernel/hooks/use-auth-kernel-surface-actions.ts",
] as const;

/**
 * Historical: after W4 fence tip advanced to W5.
 * Current tip next after K76 = B2-CLOSE (see k76-d2-w5-fence / k71 NEXT).
 */
export const K75_D2_NEXT_SUBTRACT_CLASS_ID = "W5" as const;
