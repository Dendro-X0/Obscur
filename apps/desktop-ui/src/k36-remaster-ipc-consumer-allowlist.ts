/**
 * K36 — Remaster may call only the K6 frozen one-hop IPC surface.
 * Keep arrays aligned with `packages/libobscur/src/ipc/mod.rs` (contract cross-checks).
 * ≠ Soft L3 invent · ≠ Tor Verified · ≠ MainShell dump.
 */

export const K36_IPC_SCHEMA_VERSION = 1 as const;

export const K36_ENGINE_IDS = [
  "auth",
  "dm",
  "workspace",
  "transport",
  "persistence",
  "privateTrust",
] as const;

export const K36_DM_METHODS = [
  "getThread",
  "listConversations",
  "getConversation",
  "insertMessage",
  "upsertConversation",
  "markConversationRead",
  "markConversationUnread",
  "listTombstones",
  "insertTombstone",
  "insertTombstones",
  "deleteAllTombstones",
  "deleteMessages",
  "deleteMessage",
  "enqueueOutbox",
  "getOutbox",
  "listOutboxDue",
  "bumpOutboxAttempt",
  "removeOutbox",
] as const;

export const K36_WORKSPACE_METHODS = [
  "listGroups",
  "upsertGroup",
  "listGroupMessages",
  "insertGroupMessage",
  "insertGroupTombstone",
] as const;

export const K36_TRANSPORT_METHODS = [
  "listRelayCheckpoints",
  "upsertRelayCheckpoint",
  "listConfiguredRelayUrls",
  "publishRelayEvent",
  "configureMeshConduits",
  "getMeshSnapshot",
  "publishMeshEnvelope",
  "exportOfflinePack",
  "importOfflinePack",
] as const;

export const K36_PERSISTENCE_METHODS = [
  "listVaultMediaIndex",
  "upsertVaultMediaIndex",
  "deleteVaultMediaIndex",
  "deleteAllVaultMediaIndex",
  "listCallRecords",
  "upsertCallRecord",
  "searchMessages",
  "wipeProfileLocalData",
] as const;

export const K36_PRIVATE_TRUST_METHODS = [
  "upsertRelationshipEdge",
  "listRelationshipEdges",
  "prepareT3Outbound",
  "completeT3HomeAck",
  "persistT3Inbound",
  "listDrSessions",
  "getDrSession",
  "upsertDrSession",
  "deleteDrSession",
] as const;

export const K36_SHELL_AUTH_STORAGE_COMMANDS = [
  "get_session_status",
  "init_native_session",
  "clear_native_session",
  "desktop_force_session_restore",
  "desktop_bind_session_lease",
  "auth_boot_snapshot",
  "desktop_storage_at_rest_unlock",
  "desktop_storage_at_rest_unlock_passphrase",
  "desktop_storage_at_rest_restore_keychain",
  "desktop_storage_at_rest_lock",
] as const;

export const K36_SHELL_ENGINE_COMMANDS = [
  "engine_invoke",
  "engine_invoke_transport_publish_relay_event",
  "engine_invoke_transport_configure_mesh_conduits",
  "engine_invoke_transport_get_mesh_snapshot",
  "engine_invoke_transport_publish_mesh_envelope",
  "engine_invoke_transport_export_offline_pack",
  "engine_invoke_transport_import_offline_pack",
] as const;

export const K36_SHELL_PROFILE_COMMANDS = [
  "desktop_get_profile_isolation_snapshot",
  "desktop_list_profiles",
  "desktop_create_profile",
  "desktop_rename_profile",
  "desktop_bind_window_profile",
  "desktop_remove_profile",
  "desktop_open_profile_window",
] as const;

/**
 * OS window chrome only (TitleBar) — not domain/K6 product freeze.
 * Allowed for remaster shell; must not grow into CRM/auth invent.
 */
export const K36_SHELL_OS_WINDOW_COMMANDS = [
  "window_minimize",
  "window_maximize",
  "window_unmaximize",
  "window_close",
  "window_is_maximized",
  /** DEV agent bridge focus (debug builds only on host). */
  "desktop_agent_focus_window",
] as const;

export const K36_METHODS_BY_ENGINE: Readonly<Record<string, ReadonlyArray<string>>> = {
  dm: K36_DM_METHODS,
  workspace: K36_WORKSPACE_METHODS,
  transport: K36_TRANSPORT_METHODS,
  persistence: K36_PERSISTENCE_METHODS,
  privateTrust: K36_PRIVATE_TRUST_METHODS,
};

export const K36_ALL_SHELL_COMMANDS: ReadonlyArray<string> = [
  ...K36_SHELL_AUTH_STORAGE_COMMANDS,
  ...K36_SHELL_ENGINE_COMMANDS,
  ...K36_SHELL_PROFILE_COMMANDS,
  ...K36_SHELL_OS_WINDOW_COMMANDS,
];

export const isK36ShellCommand = (name: string): boolean => (
  K36_ALL_SHELL_COMMANDS.includes(name)
);

export const isK36EngineMethod = (engine: string, method: string): boolean => {
  const methods = K36_METHODS_BY_ENGINE[engine];
  return Boolean(methods?.includes(method));
};
