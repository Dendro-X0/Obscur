/**
 * MP3g — Matrix canonical JSON for ed25519 signatures (no whitespace, sorted keys).
 * Excludes `signatures` and `unsigned` at every object level.
 */

export const matrixCanonicalJson = (value: unknown): string => {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((entry) => matrixCanonicalJson(entry)).join(",")}]`;
  }
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record)
    .filter((key) => key !== "signatures" && key !== "unsigned")
    .sort();
  const body = keys
    .map((key) => `${JSON.stringify(key)}:${matrixCanonicalJson(record[key])}`)
    .join(",");
  return `{${body}}`;
};
