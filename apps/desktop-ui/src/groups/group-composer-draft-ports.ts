/**
 * F1d — GroupsDoor helpers: prefer JoinedGroupsPorts drafts, else localStorage helpers.
 * ≠ draft sync Pass · ≠ multiparty sync Pass · ≠ Soft L3 invent.
 */

import type { JoinedGroupsPorts } from "./ports";
import {
  clearAllGroupComposerDrafts as clearAllLocalGroupComposerDrafts,
  clearGroupComposerDraft as clearLocalGroupComposerDraft,
  listGroupComposerDraftIds as listLocalGroupComposerDraftIds,
  readGroupComposerDraft as readLocalGroupComposerDraft,
  writeGroupComposerDraft as writeLocalGroupComposerDraft,
} from "./group-composer-drafts";

export const persistGroupComposerDraftViaPorts = async (
  ports: JoinedGroupsPorts | null | undefined,
  profileId: string,
  groupId: string,
  body: string,
): Promise<void> => {
  if (ports?.setGroupComposerDraft) {
    await ports.setGroupComposerDraft({ groupId, body });
    return;
  }
  writeLocalGroupComposerDraft(profileId, groupId, body);
};

export const loadGroupComposerDraftViaPorts = async (
  ports: JoinedGroupsPorts | null | undefined,
  profileId: string,
  groupId: string,
): Promise<string> => {
  if (ports?.getGroupComposerDraft) {
    return ports.getGroupComposerDraft(groupId);
  }
  return readLocalGroupComposerDraft(profileId, groupId);
};

export const listGroupComposerDraftIdsViaPorts = async (
  ports: JoinedGroupsPorts | null | undefined,
  profileId: string,
): Promise<ReadonlyArray<string>> => {
  if (ports?.listGroupComposerDraftIds) {
    return ports.listGroupComposerDraftIds();
  }
  return listLocalGroupComposerDraftIds(profileId);
};

export const clearGroupComposerDraftViaPorts = async (
  ports: JoinedGroupsPorts | null | undefined,
  profileId: string,
  groupId: string,
): Promise<void> => {
  if (ports?.clearGroupComposerDraft) {
    await ports.clearGroupComposerDraft(groupId);
    return;
  }
  clearLocalGroupComposerDraft(profileId, groupId);
};

export const clearAllGroupComposerDraftsViaPorts = async (
  ports: JoinedGroupsPorts | null | undefined,
  profileId: string,
): Promise<void> => {
  if (ports?.clearAllGroupComposerDrafts) {
    await ports.clearAllGroupComposerDrafts();
    return;
  }
  clearAllLocalGroupComposerDrafts(profileId);
};
