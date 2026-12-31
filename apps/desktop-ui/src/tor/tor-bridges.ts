/**
 * R6e / R6f / R6g / R6h — Tor bridge normalize / transports / presets / TB import.
 * Stored config ≠ Tor Verified · ≠ bootstrap Ready.
 */

export type TorBridgesSource = "custom" | "snowflake" | "obfs4" | "tb_import";

export type TorBridgesConfig = Readonly<{
  useBridges: boolean;
  /** Normalized lines including leading `Bridge `. */
  lines: ReadonlyArray<string>;
  /** R6f/R6g/R6h — how lines were chosen · missing/undefined → custom. */
  source?: TorBridgesSource;
}>;

export type TorBrowserBridgeImportResult =
  | Readonly<{ ok: true; config: TorBridgesConfig }>
  | Readonly<{ ok: false; reason: string }>;

export const EMPTY_TOR_BRIDGES: TorBridgesConfig = Object.freeze({
  useBridges: false,
  lines: Object.freeze([] as string[]),
  source: "custom" as TorBridgesSource,
});

/**
 * Tor Browser public default Snowflake lines (pt_config.json · Oct 2025).
 * Full params required outside Tor Browser’s bundled CTP defaults.
 */
export const TOR_BROWSER_SNOWFLAKE_BRIDGE_LINES: ReadonlyArray<string> = Object.freeze([
  "snowflake 192.0.2.3:80 2B280B23E1107BB62ABFC40DDCC8824814F80A72 fingerprint=2B280B23E1107BB62ABFC40DDCC8824814F80A72 url=https://voluble-torrone-fc39bf.netlify.app/ fronts=vuejs.org ice=stun:stun.epygi.com:3478,stun:stun.uls.co.za:3478,stun:stun.voipgate.com:3478,stun:stun.mixvoip.com:3478,stun:stun.nextcloud.com:3478,stun:stun.bethesda.net:3478,stun:stun.nextcloud.com:443 utls-imitate=hellorandomizedalpn",
  "snowflake 192.0.2.4:80 8838024498816A039FCBBAB14E6F40A0843051FA fingerprint=8838024498816A039FCBBAB14E6F40A0843051FA url=https://voluble-torrone-fc39bf.netlify.app/ fronts=vuejs.org ice=stun:stun.epygi.com:3478,stun:stun.uls.co.za:3478,stun:stun.voipgate.com:3478,stun:stun.mixvoip.com:3478,stun:stun.nextcloud.com:3478,stun:stun.bethesda.net:3478,stun:stun.nextcloud.com:443 utls-imitate=hellorandomizedalpn",
]);

/**
 * Tor Browser built-in / recommended obfs4 lines (pt_config.json · Dec 2025 update).
 * Public defaults · may be blocked on some nets · ≠ Tor Verified · ≠ Moat-requested bridges.
 */
export const TOR_BROWSER_OBFS4_BRIDGE_LINES: ReadonlyArray<string> = Object.freeze([
  "obfs4 37.218.245.14:38224 D9A82D2F9C2F65A18407B1D2B764F130847F8B5D cert=bjRaMrr1BRiAW8IE9U5z27fQaYgOhX1UCmOpg2pFpoMvo6ZgQMzLsaTzzQNTlm7hNcb+Sg iat-mode=0",
  "obfs4 209.148.46.65:443 74FAD13168806246602538555B5521A0383A1875 cert=ssH+9rP8dG2NLDN2XuFw63hIO/9MNNinLmxQDpVa+7kTOa9/m+tGWT1SmSYpQ9uTBGa6Hw iat-mode=0",
  "obfs4 146.57.248.225:22 10A6CD36A537FCE513A322361547444B393989F0 cert=K1gDtDAIcUfeLqbstggjIw2rtgIKqdIhUlHp82XRqNSq/mtAjp1BIC9vHKJ2FAEpGssTPw iat-mode=0",
  "obfs4 45.145.95.6:27015 C5B7CD6946FF10C5B3E89691A7D3F2C122D2117C cert=TD7PbUO0/0k6xYHMPW3vJxICfkMZNdkRrb63Zhl5j9dW3iRGiCx0A7mPhe5T2EDzQ35+Zw iat-mode=0",
  "obfs4 51.222.13.177:80 5EDAC3B810E12B01F6FD8050D2FD3E277B289A08 cert=2uplIpLQ0q9+0qMFrK5pkaYRDOe460LL9WHBvatgkuRr/SL31wBOEupaMMJ6koRE6Ld0ew iat-mode=0",
  "obfs4 212.83.43.95:443 BFE712113A72899AD685764B211FACD30FF52C31 cert=ayq0XzCwhpdysn5o0EyDUbmSOx3X/oTEbzDMvczHOdBJKlvIdHHLJGkZARtT4dcBFArPPg iat-mode=1",
  "obfs4 212.83.43.74:443 39562501228A4D5E27FCA4C0C81A01EE23AE3EE4 cert=PBwr+S8JTVZo6MPdHnkTwXJPILWADLqfMGoVvhZClMq/Urndyd42BwX9YFJHZnBB3H0XCw iat-mode=1",
]);

const stripBridgePrefix = (line: string): string => (
  line.replace(/^bridge\s+/i, "").trim()
);

/** Split paste text into normalized `Bridge …` lines (comments/blanks dropped). */
export const normalizeBridgeLines = (raw: string): string[] => {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const part of raw.split(/\r?\n/)) {
    const trimmed = part.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }
    const body = stripBridgePrefix(trimmed);
    if (!body) {
      continue;
    }
    const normalized = `Bridge ${body}`;
    if (seen.has(normalized)) {
      continue;
    }
    seen.add(normalized);
    out.push(normalized);
  }
  return out;
};

const parseSource = (value: unknown): TorBridgesSource => {
  if (value === "snowflake") {
    return "snowflake";
  }
  if (value === "obfs4") {
    return "obfs4";
  }
  if (value === "tb_import") {
    return "tb_import";
  }
  return "custom";
};

const unescapePrefsString = (raw: string): string => (
  raw
    .replace(/\\"/g, "\"")
    .replace(/\\n/g, "\n")
    .replace(/\\\\/g, "\\")
);

const extractPrefsBridgeStrings = (raw: string): string[] => {
  const indexed: Array<{ index: number; value: string }> = [];
  const indexedRe = /user_pref\s*\(\s*"torbrowser\.settings\.bridges\.bridge_strings\.(\d+)"\s*,\s*"((?:\\.|[^"\\])*)"\s*\)/g;
  for (const match of raw.matchAll(indexedRe)) {
    indexed.push({
      index: Number(match[1]),
      value: unescapePrefsString(match[2] ?? ""),
    });
  }
  if (indexed.length > 0) {
    indexed.sort((a, b) => a.index - b.index);
    return indexed.map((row) => row.value).filter((value) => value.trim().length > 0);
  }

  const arrayRe = /user_pref\s*\(\s*"torbrowser\.settings\.bridges\.bridge_strings"\s*,\s*"((?:\\.|[^"\\])*)"\s*\)/;
  const arrayMatch = arrayRe.exec(raw);
  if (!arrayMatch?.[1]) {
    return [];
  }
  const decoded = unescapePrefsString(arrayMatch[1]).trim();
  if (!decoded.startsWith("[")) {
    return decoded ? [decoded] : [];
  }
  try {
    const parsed = JSON.parse(decoded) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((line): line is string => typeof line === "string" && line.trim().length > 0);
  } catch {
    return [];
  }
};

const extractPrefsBridgesEnabled = (raw: string): boolean | undefined => {
  const match = /user_pref\s*\(\s*"torbrowser\.settings\.bridges\.enabled"\s*,\s*(true|false)\s*\)/.exec(raw);
  if (!match) {
    return undefined;
  }
  return match[1] === "true";
};

const extractTorrcUseBridges = (raw: string): boolean | undefined => {
  for (const part of raw.split(/\r?\n/)) {
    const trimmed = part.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }
    const match = /^UseBridges\s+(\d+)\b/i.exec(trimmed);
    if (match) {
      return match[1] !== "0";
    }
  }
  return undefined;
};

const extractTorrcBridgeBodies = (raw: string): string[] => {
  const out: string[] = [];
  for (const part of raw.split(/\r?\n/)) {
    const trimmed = part.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }
    if (/^ClientTransportPlugin\b/i.test(trimmed)) {
      continue;
    }
    if (/^UseBridges\b/i.test(trimmed)) {
      continue;
    }
    if (!/^Bridge\s+/i.test(trimmed)) {
      continue;
    }
    out.push(stripBridgePrefix(trimmed));
  }
  return out;
};

/**
 * R6h — parse Tor Browser prefs.js / user.js / torrc text into bridges config.
 * Does not invent recommended lines · ≠ Tor Verified · ignores CTP binary paths.
 */
export const parseTorBrowserBridgeImport = (raw: string): TorBrowserBridgeImportResult => {
  const text = typeof raw === "string" ? raw : "";
  if (!text.trim()) {
    return {
      ok: false,
      reason: "No Tor Browser prefs/torrc text · paste prefs.js or torrc · ≠ Tor Verified",
    };
  }

  const prefsLines = extractPrefsBridgeStrings(text);
  const torrcBodies = extractTorrcBridgeBodies(text);
  const bodies = prefsLines.length > 0 ? prefsLines : torrcBodies;
  const lines = normalizeBridgeLines(bodies.join("\n"));
  if (lines.length === 0) {
    return {
      ok: false,
      reason: (
        "No bridge lines found in prefs.js bridge_strings or torrc Bridge lines · "
        + "≠ Tor Verified"
      ),
    };
  }

  const prefsEnabled = extractPrefsBridgesEnabled(text);
  const torrcUse = extractTorrcUseBridges(text);
  const explicitOff = prefsEnabled === false || torrcUse === false;
  const useBridges = explicitOff ? false : true;

  return {
    ok: true,
    config: {
      useBridges,
      lines,
      source: "tb_import",
    },
  };
};

export const parseTorBridgesConfig = (value: unknown): TorBridgesConfig => {
  if (!value || typeof value !== "object") {
    return EMPTY_TOR_BRIDGES;
  }
  const record = value as Record<string, unknown>;
  const useBridges = record.useBridges === true || record.use_bridges === true;
  const linesRaw = record.lines;
  const joined = Array.isArray(linesRaw)
    ? linesRaw.filter((line): line is string => typeof line === "string").join("\n")
    : typeof linesRaw === "string"
      ? linesRaw
      : "";
  return {
    useBridges,
    lines: normalizeBridgeLines(joined),
    source: parseSource(record.source),
  };
};

/** R6f — one-click Snowflake preset · ≠ Tor Verified · does not enable Tor preference. */
export const applySnowflakePreset = (): TorBridgesConfig => ({
  useBridges: true,
  lines: normalizeBridgeLines(TOR_BROWSER_SNOWFLAKE_BRIDGE_LINES.join("\n")),
  source: "snowflake",
});

/** R6g — one-click recommended obfs4 · ≠ Tor Verified · does not enable Tor preference. */
export const applyObfs4Preset = (): TorBridgesConfig => ({
  useBridges: true,
  lines: normalizeBridgeLines(TOR_BROWSER_OBFS4_BRIDGE_LINES.join("\n")),
  source: "obfs4",
});

export const bridgesConfigToPaste = (config: TorBridgesConfig): string => (
  config.lines.map((line) => stripBridgePrefix(line)).join("\n")
);

/** Transport tokens that need ClientTransportPlugin (obfs4 / snowflake / webtunnel / meek_lite). */
export const detectBridgeTransports = (
  lines: ReadonlyArray<string>,
): ReadonlyArray<"obfs4" | "snowflake" | "webtunnel" | "meek_lite"> => {
  const found = new Set<"obfs4" | "snowflake" | "webtunnel" | "meek_lite">();
  for (const line of lines) {
    const body = stripBridgePrefix(line).toLowerCase();
    if (body.startsWith("obfs4 ")) {
      found.add("obfs4");
    } else if (body.startsWith("snowflake ")) {
      found.add("snowflake");
    } else if (body.startsWith("webtunnel ")) {
      found.add("webtunnel");
    } else if (body.startsWith("meek_lite ") || body.startsWith("meek ")) {
      found.add("meek_lite");
    }
  }
  return [...found];
};

export type TorBridgesHonestyOptions = Readonly<{
  /** When false, surface missing snowflake-client honesty. Unknown → omit. */
  snowflakePtFound?: boolean;
  /** When false, surface missing lyrebird/obfs4proxy honesty. Unknown → omit. */
  obfs4PtFound?: boolean;
}>;

export const describeTorBridgesHonesty = (
  config: TorBridgesConfig,
  options: TorBridgesHonestyOptions = {},
): string => {
  if (!config.useBridges) {
    return "Bridges off · clearnet Tor directory path · ≠ Tor Verified";
  }
  if (config.lines.length === 0) {
    return "Use bridges on · no lines stored yet · ≠ Tor Verified";
  }
  const transports = detectBridgeTransports(config.lines);
  const source = parseSource(config.source);
  const needsSnowflake = transports.includes("snowflake") || source === "snowflake";
  const needsObfs4 = (
    transports.includes("obfs4")
    || source === "obfs4"
    || (source === "tb_import" && transports.includes("obfs4"))
  );
  if (needsSnowflake && options.snowflakePtFound === false) {
    return (
      "Snowflake preset/lines on · snowflake-client not found · install Tor Browser "
      + "PluggableTransports or set OBSCUR_SNOWFLAKE_BIN · ≠ Tor Verified"
    );
  }
  if (needsObfs4 && options.obfs4PtFound === false) {
    return (
      "Recommended obfs4 / obfs4 lines on · lyrebird/obfs4proxy not found · install Tor Browser "
      + "PluggableTransports or set OBSCUR_OBFS4_BIN · ≠ Tor Verified"
    );
  }
  if (source === "snowflake") {
    return (
      `Snowflake preset · ${config.lines.length} line(s) · gateway discovers snowflake-client `
      + `(Tor Browser PluggableTransports or OBSCUR_SNOWFLAKE_BIN) · restart applies · ≠ Tor Verified`
    );
  }
  if (source === "obfs4") {
    return (
      `Recommended obfs4 · ${config.lines.length} line(s) · gateway discovers lyrebird/obfs4proxy `
      + `(Tor Browser PluggableTransports or OBSCUR_OBFS4_BIN) · restart applies · ≠ Tor Verified`
    );
  }
  if (source === "tb_import") {
    const transportNote = transports.length > 0
      ? ` · transports: ${transports.join(", ")}`
      : "";
    return (
      `Imported from Tor Browser · ${config.lines.length} line(s)${transportNote} `
      + `· lyrebird/snowflake-client still required · restart applies · ≠ Tor Verified`
    );
  }
  const transportNote = transports.length > 0
    ? needsSnowflake
      ? ` · transports: ${transports.join(", ")} · gateway discovers snowflake-client/lyrebird (or OBSCUR_SNOWFLAKE_BIN / OBSCUR_OBFS4_BIN) · restart applies · ≠ Tor Verified`
      : ` · transports: ${transports.join(", ")} · gateway discovers lyrebird/obfs4proxy (or set OBSCUR_OBFS4_BIN) · restart applies · ≠ Tor Verified`
    : "";
  return `Bridges on · ${config.lines.length} line(s) stored · source custom${transportNote}`;
};
