/**
 * U9 / U10 — presentational partition of list into Pinned / rest.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ push invent · ≠ multiparty sync Pass.
 */

export type ConversationListSectionId = "pinned" | "chats";

export type ConversationListSectionRow = Readonly<{
  id: string;
}>;

export type ConversationListSection<T extends ConversationListSectionRow> = Readonly<{
  id: ConversationListSectionId;
  label: string;
  rows: ReadonlyArray<T>;
}>;

export type PartitionConversationListSectionsOptions = Readonly<{
  pinnedLabel?: string;
  /** Label for the non-pinned section (Chats / Rooms / …). */
  restLabel?: string;
}>;

export const partitionConversationListSections = <T extends ConversationListSectionRow>(
  rows: ReadonlyArray<T>,
  pinnedIds: ReadonlySet<string> | ReadonlyArray<string>,
  options: PartitionConversationListSectionsOptions = {},
): ReadonlyArray<ConversationListSection<T>> => {
  const pinnedIdList = Array.isArray(pinnedIds) ? pinnedIds : [...pinnedIds];
  const pinned = new Set(
    pinnedIdList.map((id) => id.trim().toLowerCase()).filter(Boolean),
  );
  const pinnedLabel = (options.pinnedLabel ?? "Pinned").trim() || "Pinned";
  const restLabel = (options.restLabel ?? "Chats").trim() || "Chats";
  const pinnedRows: T[] = [];
  const chatRows: T[] = [];
  for (const row of rows) {
    const id = row.id.trim().toLowerCase();
    if (id && pinned.has(id)) {
      pinnedRows.push(row);
    } else {
      chatRows.push(row);
    }
  }
  const out: ConversationListSection<T>[] = [];
  if (pinnedRows.length > 0) {
    out.push({ id: "pinned", label: pinnedLabel, rows: pinnedRows });
  }
  if (chatRows.length > 0) {
    out.push({ id: "chats", label: restLabel, rows: chatRows });
  }
  return out;
};
