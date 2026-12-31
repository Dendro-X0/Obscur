/**
 * Matrix promote — vite_lab operator prefill from OBSCUR_MATRIX_* (apps/pwa/.env.local via vite envDir).
 * Lab/dev only · secrets stay local · ≠ invent promote Pass.
 */

export type MatrixLabEnvPrefill = Readonly<{
  homeserverUrl: string;
  userId: string;
  accessToken: string;
  roomId: string;
  present: boolean;
}>;

export type MatrixLabEnvKeyReader = (key: string) => string;

const readMeta: MatrixLabEnvKeyReader = (key) => {
  try {
    const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
    const value = env?.[key];
    return typeof value === "string" ? value.trim() : "";
  } catch {
    return "";
  }
};

export const readMatrixLabEnvPrefill = (
  readKey: MatrixLabEnvKeyReader = readMeta,
): MatrixLabEnvPrefill => {
  const homeserverUrl = readKey("OBSCUR_MATRIX_HS_URL");
  const userId = readKey("OBSCUR_MATRIX_USER");
  const accessToken = readKey("OBSCUR_MATRIX_ACCESS_TOKEN");
  const roomId = readKey("OBSCUR_MATRIX_ROOM_ID");
  const present = Boolean(homeserverUrl && accessToken);
  return { homeserverUrl, userId, accessToken, roomId, present };
};
