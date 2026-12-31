/**
 * R26 — remaster profile local wipe.
 * Soft L3 / Continuity invent not claimed.
 */

export type ProfileWipeReport = Readonly<{
  profileId: string;
  rowsDeleted: number;
  profileRowDeleted: boolean;
}>;

export type ProfileWipePorts = Readonly<{
  /** Destructive local wipe via persistence.wipeProfileLocalData (K15). */
  wipeLocalData: (params?: Readonly<{
    removeProfileRow?: boolean;
  }>) => Promise<ProfileWipeReport>;
}>;
