import type { RelayCheckpointsPorts } from "./relay-checkpoints-ports";

/** Lab — empty checkpoint list. */
export const createLabRelayCheckpointsPorts = (): RelayCheckpointsPorts => ({
  listCheckpoints: async () => [],
});
