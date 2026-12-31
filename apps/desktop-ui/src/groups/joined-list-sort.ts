/**
 * R103 — local Groups joined list sort polish.
 * ≠ Soft L3 invent · ≠ multiparty sync Pass.
 */

export type JoinedListSort =
  | "name-asc"
  | "name-desc"
  | "newest"
  | "oldest";

export const JOINED_LIST_SORTS: ReadonlyArray<JoinedListSort> = [
  "name-asc",
  "name-desc",
  "newest",
  "oldest",
];

export const nextJoinedListSort = (
  current: JoinedListSort,
): JoinedListSort => {
  const index = JOINED_LIST_SORTS.indexOf(current);
  return JOINED_LIST_SORTS[(index + 1) % JOINED_LIST_SORTS.length]!;
};

export const joinedListSortLabel = (mode: JoinedListSort): string => {
  switch (mode) {
    case "name-asc":
      return "Name A–Z";
    case "name-desc":
      return "Name Z–A";
    case "newest":
      return "Newest";
    case "oldest":
      return "Oldest";
  }
};

export type JoinedListSortRow = Readonly<{
  name: string;
  joinedAtUnixMs: number;
}>;

export const compareJoinedListRows = (
  a: JoinedListSortRow,
  b: JoinedListSortRow,
  mode: JoinedListSort,
): number => {
  switch (mode) {
    case "name-asc":
      return a.name.localeCompare(b.name);
    case "name-desc":
      return b.name.localeCompare(a.name);
    case "newest":
      return b.joinedAtUnixMs - a.joinedAtUnixMs;
    case "oldest":
      return a.joinedAtUnixMs - b.joinedAtUnixMs;
  }
};
