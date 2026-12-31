/**
 * R6m4 — resolve user-picked lyrebird / PluggableTransports path.
 * Path comes from Tauri dialog (absolute) · ≠ silent download · ≠ PT install Pass.
 */

export type PtAcquireOk = Readonly<{
  ok: true;
  obfs4Bin: string | null;
  snowflakeBin: string | null;
  pickedPath: string;
}>;

export type PtAcquireFail = Readonly<{
  ok: false;
  reason: string;
}>;

export type PtAcquireResult = PtAcquireOk | PtAcquireFail;

export type PtAcquireFs = Readonly<{
  fileExists: (path: string) => boolean;
  /** When omitted, only basename-matched files are accepted (no directory probe). */
  isDirectory?: (path: string) => boolean;
}>;

const OBFS4_NAMES = new Set([
  "lyrebird",
  "lyrebird.exe",
  "obfs4proxy",
  "obfs4proxy.exe",
]);

const SNOWFLAKE_NAMES = new Set([
  "snowflake-client",
  "snowflake-client.exe",
  "snowflake",
  "snowflake.exe",
  "lyrebird",
  "lyrebird.exe",
]);

const basenameOf = (path: string): string => {
  const normalized = path.replace(/\\/g, "/");
  const parts = normalized.split("/");
  return (parts[parts.length - 1] ?? "").trim();
};

const joinPath = (dir: string, name: string): string => {
  const trimmed = dir.replace(/[/\\]+$/, "");
  const sep = dir.includes("\\") ? "\\" : "/";
  return `${trimmed}${sep}${name}`;
};

const DIR_CANDIDATES = [
  "lyrebird.exe",
  "lyrebird",
  "obfs4proxy.exe",
  "obfs4proxy",
  "snowflake-client.exe",
  "snowflake-client",
  "snowflake.exe",
  "snowflake",
] as const;

/**
 * Pure path classification — does not touch the filesystem itself.
 */
export const classifyPtAcquirePath = (
  pickedPath: string,
  fs: PtAcquireFs,
): PtAcquireResult => {
  const trimmed = pickedPath.trim();
  if (!trimmed) {
    return {
      ok: false,
      reason: "No path picked · choose lyrebird.exe or PluggableTransports · ≠ PT install Pass",
    };
  }

  const base = basenameOf(trimmed).toLowerCase();
  let obfs4Bin: string | null = null;
  let snowflakeBin: string | null = null;

  const asFile = fs.fileExists(trimmed);
  if (asFile && OBFS4_NAMES.has(base)) {
    obfs4Bin = trimmed;
  }
  if (asFile && SNOWFLAKE_NAMES.has(base)) {
    snowflakeBin = trimmed;
  }

  if (obfs4Bin || snowflakeBin) {
    return { ok: true, obfs4Bin, snowflakeBin, pickedPath: trimmed };
  }

  if (asFile && fs.isDirectory?.(trimmed) !== true) {
    return {
      ok: false,
      reason: (
        "Picked file is not lyrebird/obfs4proxy/snowflake-client · "
        + "≠ PT install Pass"
      ),
    };
  }

  // Directory probe (or unknown path when isDirectory says true / omitted with no file).
  if (fs.isDirectory?.(trimmed) === true || (!asFile && fs.isDirectory)) {
    for (const name of DIR_CANDIDATES) {
      const candidate = joinPath(trimmed, name);
      if (!fs.fileExists(candidate)) {
        continue;
      }
      const lower = name.toLowerCase();
      if (!obfs4Bin && OBFS4_NAMES.has(lower)) {
        obfs4Bin = candidate;
      }
      if (!snowflakeBin && SNOWFLAKE_NAMES.has(lower)) {
        snowflakeBin = candidate;
      }
    }
  }

  if (!obfs4Bin && !snowflakeBin) {
    return {
      ok: false,
      reason: (
        "No lyrebird/obfs4proxy/snowflake-client at picked path · "
        + "pick the binary or PluggableTransports folder · ≠ PT install Pass"
      ),
    };
  }

  return {
    ok: true,
    obfs4Bin,
    snowflakeBin,
    pickedPath: trimmed,
  };
};

export const resolvePtAcquireFromPickedPath = (
  pickedPath: string,
  fs: PtAcquireFs = { fileExists: () => false },
): PtAcquireResult => classifyPtAcquirePath(pickedPath, fs);

/** Candidate absolute paths when the user picks a PluggableTransports folder. */
export const ptAcquireCandidatesInDirectory = (dirPath: string): ReadonlyArray<string> => {
  const trimmed = dirPath.trim();
  if (!trimmed) {
    return [];
  }
  return DIR_CANDIDATES.map((name) => joinPath(trimmed, name));
};

export const describePtAcquireHonesty = (result: PtAcquireOk): string => {
  const bits: string[] = ["PT acquire · user-picked"];
  if (result.obfs4Bin) {
    bits.push(`obfs4=${basenameOf(result.obfs4Bin)}`);
  }
  if (result.snowflakeBin) {
    bits.push(`snowflake=${basenameOf(result.snowflakeBin)}`);
  }
  bits.push("no silent download · ≠ PT install Pass · ≠ Tor Verified invent");
  return bits.join(" · ");
};

export const ptAcquireGatewayBody = (
  result: PtAcquireOk,
): Readonly<{ obfs4Bin?: string; snowflakeBin?: string }> => {
  const body: { obfs4Bin?: string; snowflakeBin?: string } = {};
  if (result.obfs4Bin) {
    body.obfs4Bin = result.obfs4Bin;
  }
  if (result.snowflakeBin) {
    body.snowflakeBin = result.snowflakeBin;
  }
  return body;
};
