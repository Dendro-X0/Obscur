/**
 * Discovery Exact Match → Connection Profile face handoff.
 * Prefer CRM edge label/avatar; fall back to resolve hints before Connect.
 * ≠ invent contacts · Soft L3 invent false · ≠ presence Pass.
 */

export type ConnectionProfileResolvedFace = Readonly<{
  displayLabel: string | null;
  avatarUrl: string | null;
}>;

export const resolveConnectionProfileFace = (params: Readonly<{
  edgeDisplayLabel?: string | null;
  edgeAvatarUrl?: string | null;
  resolvedDisplayLabel?: string | null;
  resolvedAvatarUrl?: string | null;
}>): ConnectionProfileResolvedFace => {
  const edgeLabel = (params.edgeDisplayLabel ?? "").trim();
  const edgeAvatar = (params.edgeAvatarUrl ?? "").trim();
  const resolvedLabel = (params.resolvedDisplayLabel ?? "").trim();
  const resolvedAvatar = (params.resolvedAvatarUrl ?? "").trim();
  return {
    displayLabel: edgeLabel || resolvedLabel || null,
    avatarUrl: edgeAvatar || resolvedAvatar || null,
  };
};
