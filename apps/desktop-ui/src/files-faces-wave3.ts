/**
 * FFW3 — Files Faces Wave 3 (cloud Vault browser · docked preview pane).
 * ≠ AV Pass · ≠ remote catalog Pass · ≠ Soft L3 invent.
 */

export const FILES_FACES_WAVE3 = true as const;
export const FILES_FACES_WAVE3_PASS_INVENT = false as const;
export const FILES_FACES_WAVE3_AV_PASS = false as const;
export const FILES_FACES_WAVE3_REMOTE_CATALOG_PASS = false as const;
export const FILES_FACES_WAVE3_FAVORITES_PASS = false as const;
export const FILES_FACES_WAVE3_SOFT_L3_INVENT = false as const;
export const FILES_FACES_WAVE3_MAIN_SHELL_DUMP = false as const;

export const FILES_FACES_WAVE3_NAMED_ASK = "files faces Wave 3" as const;
export const FILES_FACES_WAVE3_PROOF_GATE = "verify:files-faces-wave3" as const;
export const FILES_FACES_WAVE3_OWNER =
  "apps/desktop-ui/src/storage/VaultPreviewPane.tsx" as const;
export const FILES_FACES_WAVE3_STAMP = "ffw3" as const;

export const FILES_FACES_WAVE3_SURFACES = [
  "vault-browser--ffw3",
  "vault-chrome--ffw3",
  "vault-preview-pane--ffw3",
] as const;

export type VaultBrowserViewMode = "grid" | "list";
