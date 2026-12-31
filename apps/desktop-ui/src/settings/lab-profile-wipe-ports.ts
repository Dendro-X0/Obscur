import type { ProfileWipePorts } from "./profile-wipe-ports";

/** Lab — no-op wipe report. */
export const createLabProfileWipePorts = (
  profileId = "lab",
): ProfileWipePorts => ({
  wipeLocalData: async () => ({
    profileId,
    rowsDeleted: 0,
    profileRowDeleted: false,
  }),
});
