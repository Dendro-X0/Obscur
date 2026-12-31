/**
 * Matrix promote Pass bar — classify login/CS failures honestly.
 * M_UNKNOWN_TOKEN / auth rejects are operator residuals · not invent Pass.
 */

export type MatrixAuthBlockReason = "operator" | "network";

const OPERATOR_MARKERS = [
  "M_UNKNOWN_TOKEN",
  "M_FORBIDDEN",
  "M_UNAUTHORIZED",
  "Invalid password",
  "403",
  "401",
  "Token is not active",
] as const;

export const classifyMatrixAuthBlockReason = (detail: string): MatrixAuthBlockReason => {
  const text = detail.trim();
  if (!text) {
    return "network";
  }
  for (const marker of OPERATOR_MARKERS) {
    if (text.includes(marker)) {
      return "operator";
    }
  }
  return "network";
};

export const formatMatrixLoginStatus = (error: unknown): string => {
  const detail = error instanceof Error ? error.message : String(error);
  const reason = classifyMatrixAuthBlockReason(detail);
  if (reason === "operator") {
    return `${detail} · credential residual only · cleartext feasibility retained (MP2 Pass) · ≠ invent infeasible · ≠ invent promote Pass`;
  }
  return `${detail} · network/HS residual · cleartext feasibility retained (MP2 Pass) · ≠ invent promote Pass`;
};

/**
 * Shape check is presence-only.
 * matrix.org OAuth / some Element exports issue short `mat_…` tokens that still whoami 200 —
 * do NOT invent a minimum length gate (that blocked a live valid token).
 */
export const MATRIX_ACCESS_TOKEN_MIN_LEN = 1 as const;

export const assessMatrixAccessTokenShape = (token: string): Readonly<{
  ok: boolean;
  length: number;
  hint: string | null;
}> => {
  const trimmed = token.trim();
  const length = trimmed.length;
  if (!trimmed) {
    return { ok: false, length: 0, hint: "Access token empty · paste Element Help → Access Token (full)" };
  }
  return { ok: true, length, hint: null };
};
