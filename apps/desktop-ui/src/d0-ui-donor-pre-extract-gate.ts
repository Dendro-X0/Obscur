/**
 * D0 / PHASE-UI-DONOR — pre-extract gate inventory.
 * ≠ invent Tor Verified · ≠ Soft L3 invent · ≠ residual-zero · ≠ MainShell dump · ≠ U1 extract.
 */

import {
  K91_BACKEND_COMPLETE_CLAIMABLE,
  K91_REMASTER_FEATURES_IMPORT_COUNT,
  K91_RUST_KERNEL_BAND_CLOSED_PRACTICAL,
} from "./k91-post-backend-complete-rust-residual-honesty";
import { K36_IPC_SCHEMA_VERSION } from "./k36-remaster-ipc-consumer-allowlist";

export const D0_UI_DONOR_PRE_EXTRACT_GATE_TIP = true as const;

/** Gate A — kernel ready for donor migrate (≠ residual-zero). */
export const D0_BACKEND_COMPLETE_CLAIMABLE = K91_BACKEND_COMPLETE_CLAIMABLE;
export const D0_RUST_KERNEL_BAND_CLOSED_PRACTICAL = K91_RUST_KERNEL_BAND_CLOSED_PRACTICAL;
export const D0_IPC_SCHEMA_VERSION = K36_IPC_SCHEMA_VERSION;
export const D0_REMASTER_FEATURES_IMPORT_COUNT = K91_REMASTER_FEATURES_IMPORT_COUNT;

/** Gate B — remaster typed ports (new backend interfaces). */
export const D0_REMASTER_PORT_PATHS = [
  "apps/desktop-ui/src/auth/auth-store-ports.ts",
  "apps/desktop-ui/src/auth/session-store-ports.ts",
  "apps/desktop-ui/src/profiles/profiles-store-ports.ts",
  "apps/desktop-ui/src/messaging/dm-store-ports.ts",
  "apps/desktop-ui/src/groups/group-store-ports.ts",
  "apps/desktop-ui/src/trust/crm-store-ports.ts",
  "apps/desktop-ui/src/persistence/persistence-store-ports.ts",
  "apps/desktop-ui/src/transport/transport-store-ports.ts",
  "apps/desktop-ui/src/quarantine/quarantine-store-ports.ts",
  "apps/desktop-ui/src/runtime/vite-tauri-engine-host.ts",
  "packages/obscur-engine-contracts/src/host-engine-port.ts",
] as const;

export const D0_REMASTER_PORT_PLANE_IDS = [
  "auth",
  "session",
  "profiles",
  "dm",
  "groups",
  "crm",
  "persistence",
  "transport",
  "quarantine",
  "hostEngine",
] as const;

/** Gate C — U1 donor leaf candidates (visual only · strip domain at extract). */
export const D0_DONOR_LEAF_CANDIDATES = [
  "apps/pwa/app/features/messaging/components/sidebar-list-chrome.tsx",
  "apps/pwa/app/features/messaging/components/sidebar-list-chrome-desktop.tsx",
  "apps/pwa/app/features/messaging/components/sidebar-list-chrome-mobile.tsx",
  "apps/pwa/app/features/messaging/components/conversation-row.tsx",
  "apps/pwa/app/features/messaging/components/chat-header.tsx",
  "apps/pwa/app/features/messaging/components/message-list.tsx",
  "apps/pwa/app/features/messaging/components/composer.tsx",
] as const;

/** Gate D — dual-owner refuse (do not migrate as logic). */
export const D0_DUAL_OWNER_REFUSE = [
  "apps/pwa/app/features/main-shell/main-shell.tsx",
  "apps/pwa/app/features/main-shell/hooks/use-dm-sync.ts",
  "apps/pwa/app/features/main-shell/hooks/use-chat-actions.ts",
  "apps/pwa/app/features/main-shell/hooks/use-main-shell-state.ts",
  "MessagingProvider",
  "@/app/features",
] as const;

export const D0_U1_EXTRACT_NOT_STARTED = true as const;

/** Next — U1 visual extract onto remaster ports. */
export const D0_NEXT_CUT_ID = "U1" as const;
