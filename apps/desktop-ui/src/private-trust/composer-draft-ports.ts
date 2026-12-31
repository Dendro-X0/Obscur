/**
 * F1c — Home helpers: prefer ProductSignalsPorts drafts, else localStorage helpers.
 * ≠ draft sync Pass · ≠ Soft L3 invent.
 */

import type { ProductSignalsPorts } from "../product-signals/ports";
import {
  clearAllComposerDrafts as clearAllLocalComposerDrafts,
  clearComposerDraft as clearLocalComposerDraft,
  listComposerDraftIds as listLocalComposerDraftIds,
  readComposerDraft as readLocalComposerDraft,
  writeComposerDraft as writeLocalComposerDraft,
} from "./composer-drafts";

export const persistComposerDraftViaPorts = async (
  ports: ProductSignalsPorts | null | undefined,
  profileId: string,
  conversationId: string,
  body: string,
): Promise<void> => {
  if (ports?.setComposerDraft) {
    await ports.setComposerDraft({ conversationId, body });
    return;
  }
  writeLocalComposerDraft(profileId, conversationId, body);
};

export const loadComposerDraftViaPorts = async (
  ports: ProductSignalsPorts | null | undefined,
  profileId: string,
  conversationId: string,
): Promise<string> => {
  if (ports?.getComposerDraft) {
    return ports.getComposerDraft(conversationId);
  }
  return readLocalComposerDraft(profileId, conversationId);
};

export const listComposerDraftIdsViaPorts = async (
  ports: ProductSignalsPorts | null | undefined,
  profileId: string,
): Promise<ReadonlyArray<string>> => {
  if (ports?.listComposerDraftIds) {
    return ports.listComposerDraftIds();
  }
  return listLocalComposerDraftIds(profileId);
};

export const clearComposerDraftViaPorts = async (
  ports: ProductSignalsPorts | null | undefined,
  profileId: string,
  conversationId: string,
): Promise<void> => {
  if (ports?.clearComposerDraft) {
    await ports.clearComposerDraft(conversationId);
    return;
  }
  clearLocalComposerDraft(profileId, conversationId);
};

export const clearAllComposerDraftsViaPorts = async (
  ports: ProductSignalsPorts | null | undefined,
  profileId: string,
): Promise<void> => {
  if (ports?.clearAllComposerDrafts) {
    await ports.clearAllComposerDrafts();
    return;
  }
  clearAllLocalComposerDrafts(profileId);
};
