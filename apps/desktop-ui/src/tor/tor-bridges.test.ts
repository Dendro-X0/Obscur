import { describe, expect, it } from "vitest";
import {
  applyObfs4Preset,
  applySnowflakePreset,
  bridgesConfigToPaste,
  describeTorBridgesHonesty,
  detectBridgeTransports,
  normalizeBridgeLines,
  parseTorBrowserBridgeImport,
  parseTorBridgesConfig,
  TOR_BROWSER_OBFS4_BRIDGE_LINES,
  TOR_BROWSER_SNOWFLAKE_BRIDGE_LINES,
} from "./tor-bridges";

describe("tor-bridges (R6e / R6f / R6g / R6h)", () => {
  it("normalizes paste with and without Bridge prefix", () => {
    const lines = normalizeBridgeLines(`
# comment
obfs4 1.2.3.4:443 FINGERPRINT cert=x iat-mode=0
Bridge snowflake 192.0.2.3:80 fingerprint
obfs4 1.2.3.4:443 FINGERPRINT cert=x iat-mode=0
`);
    expect(lines).toEqual([
      "Bridge obfs4 1.2.3.4:443 FINGERPRINT cert=x iat-mode=0",
      "Bridge snowflake 192.0.2.3:80 fingerprint",
    ]);
    expect(detectBridgeTransports(lines)).toEqual(["obfs4", "snowflake"]);
  });

  it("honesty never claims Tor Verified", () => {
    const empty = describeTorBridgesHonesty({ useBridges: true, lines: [] });
    expect(empty).toContain("≠ Tor Verified");
    const stored = describeTorBridgesHonesty({
      useBridges: true,
      lines: ["Bridge obfs4 1.2.3.4:443 x"],
      source: "custom",
    });
    expect(stored).toContain("1 line");
    expect(stored).toContain("≠ Tor Verified");
    expect(bridgesConfigToPaste(parseTorBridgesConfig({
      useBridges: true,
      lines: ["Bridge obfs4 1.2.3.4:443 x"],
    }))).toBe("obfs4 1.2.3.4:443 x");
  });

  it("R6f Snowflake preset pins Tor Browser lines · source snowflake", () => {
    const preset = applySnowflakePreset();
    expect(preset.useBridges).toBe(true);
    expect(preset.source).toBe("snowflake");
    expect(preset.lines).toHaveLength(TOR_BROWSER_SNOWFLAKE_BRIDGE_LINES.length);
    expect(preset.lines.every((line) => line.startsWith("Bridge snowflake "))).toBe(true);
    expect(detectBridgeTransports(preset.lines)).toEqual(["snowflake"]);
    const honesty = describeTorBridgesHonesty(preset);
    expect(honesty).toContain("Snowflake preset");
    expect(honesty).toContain("≠ Tor Verified");
    expect(honesty).not.toMatch(/Verified\s*Pass/i);
  });

  it("R6g recommended obfs4 preset pins Tor Browser lines · source obfs4", () => {
    const preset = applyObfs4Preset();
    expect(preset.useBridges).toBe(true);
    expect(preset.source).toBe("obfs4");
    expect(preset.lines).toHaveLength(TOR_BROWSER_OBFS4_BRIDGE_LINES.length);
    expect(preset.lines.every((line) => line.startsWith("Bridge obfs4 "))).toBe(true);
    expect(detectBridgeTransports(preset.lines)).toEqual(["obfs4"]);
    const honesty = describeTorBridgesHonesty(preset);
    expect(honesty).toContain("Recommended obfs4");
    expect(honesty).toContain("≠ Tor Verified");
    expect(honesty).not.toMatch(/Verified\s*Pass/i);
  });

  it("R6f/R6g/R6h source round-trip · missing source → custom", () => {
    expect(parseTorBridgesConfig({
      useBridges: true,
      lines: ["Bridge snowflake 192.0.2.3:80 x"],
      source: "snowflake",
    }).source).toBe("snowflake");
    expect(parseTorBridgesConfig({
      useBridges: true,
      lines: ["Bridge obfs4 1.2.3.4:443 x"],
      source: "obfs4",
    }).source).toBe("obfs4");
    expect(parseTorBridgesConfig({
      useBridges: true,
      lines: ["Bridge obfs4 1.2.3.4:443 x"],
      source: "tb_import",
    }).source).toBe("tb_import");
    expect(parseTorBridgesConfig({
      useBridges: true,
      lines: ["Bridge obfs4 1.2.3.4:443 x"],
    }).source).toBe("custom");
  });

  it("R6h imports Tor Browser prefs.js indexed bridge_strings", () => {
    const prefs = `
user_pref("torbrowser.settings.bridges.bridge_strings.0", "obfs4 144.31.7.84:8443 257CEC4AD56C5F37DB9D09B5178335DEE628E654 cert=Cda4/Ij8MQjWGfG3ibWi3LXl81TTzgLToVr7iamVSpq3kvDQYecR1zcHdadw33i3aCIWcA iat-mode=0");
user_pref("torbrowser.settings.bridges.bridge_strings.1", "obfs4 185.177.207.217:11217 4F90F6C2293158869710289D549FBDE9EDF571A3 cert=jujSpLTIwJP44TG8s7HnQ5mLh5IEwtyvRlVN0xW5FJrsiPhbaB2gr1dK8jsdFV1VOSe6CQ iat-mode=2");
user_pref("torbrowser.settings.bridges.enabled", true);
user_pref("torbrowser.settings.bridges.source", 1);
`;
    const parsed = parseTorBrowserBridgeImport(prefs);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) {
      return;
    }
    expect(parsed.config.source).toBe("tb_import");
    expect(parsed.config.useBridges).toBe(true);
    expect(parsed.config.lines).toHaveLength(2);
    expect(parsed.config.lines[0]).toContain("144.31.7.84:8443");
    expect(describeTorBridgesHonesty(parsed.config)).toContain("Imported from Tor Browser");
    expect(describeTorBridgesHonesty(parsed.config)).toContain("≠ Tor Verified");
  });

  it("R6h imports torrc Bridge lines · ignores ClientTransportPlugin", () => {
    const torrc = `
# Tor Browser torrc
Bridge obfs4 144.31.7.84:8443 257CEC4AD56C5F37DB9D09B5178335DEE628E654 cert=abc iat-mode=0
Bridge obfs4 185.177.207.217:11217 4F90F6C2293158869710289D549FBDE9EDF571A3 cert=def iat-mode=2
ClientTransportPlugin obfs4 exec E:/Tor Browser/Browser/TorBrowser/Tor/PluggableTransports/lyrebird.exe
UseBridges 1
`;
    const parsed = parseTorBrowserBridgeImport(torrc);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) {
      return;
    }
    expect(parsed.config.source).toBe("tb_import");
    expect(parsed.config.lines).toHaveLength(2);
    expect(parsed.config.lines.join("\n")).not.toContain("ClientTransportPlugin");
    expect(parsed.config.lines.join("\n")).not.toContain("lyrebird");
  });

  it("R6h empty / no bridges → ok false · does not invent recommended", () => {
    const empty = parseTorBrowserBridgeImport("user_pref(\"something.else\", true);");
    expect(empty.ok).toBe(false);
    if (empty.ok) {
      return;
    }
    expect(empty.reason).toContain("No bridge lines");
    expect(empty.reason).toContain("≠ Tor Verified");
  });

  it("R6f honesty when snowflake PT missing", () => {
    const honesty = describeTorBridgesHonesty(applySnowflakePreset(), {
      snowflakePtFound: false,
    });
    expect(honesty).toContain("snowflake-client not found");
    expect(honesty).toContain("≠ Tor Verified");
  });

  it("R6g honesty when obfs4 PT missing", () => {
    const honesty = describeTorBridgesHonesty(applyObfs4Preset(), {
      obfs4PtFound: false,
    });
    expect(honesty).toContain("lyrebird/obfs4proxy not found");
    expect(honesty).toContain("≠ Tor Verified");
  });
});
