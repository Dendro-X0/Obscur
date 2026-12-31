import { describe, expect, it } from "vitest";
import {
  classifyPtAcquirePath,
  describePtAcquireHonesty,
  ptAcquireCandidatesInDirectory,
  ptAcquireGatewayBody,
} from "./tor-pt-acquire";

describe("tor-pt-acquire (R6m4)", () => {
  it("accepts lyrebird.exe file pick", () => {
    const result = classifyPtAcquirePath(
      "E:/Tor Browser/Browser/TorBrowser/Tor/PluggableTransports/lyrebird.exe",
      { fileExists: () => true },
    );
    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.obfs4Bin).toContain("lyrebird.exe");
    expect(describePtAcquireHonesty(result)).toContain("user-picked");
    expect(describePtAcquireHonesty(result)).toContain("≠ PT install Pass");
    expect(ptAcquireGatewayBody(result).obfs4Bin).toContain("lyrebird.exe");
  });

  it("rejects non-PT file without treating it as a directory", () => {
    const result = classifyPtAcquirePath("E:/notes/readme.txt", {
      fileExists: () => true,
    });
    expect(result.ok).toBe(false);
    if (result.ok) {
      return;
    }
    expect(result.reason).toContain("not lyrebird");
  });

  it("probes PluggableTransports directory when isDirectory", () => {
    const dir = "E:/Tor Browser/Browser/TorBrowser/Tor/PluggableTransports";
    const result = classifyPtAcquirePath(dir, {
      fileExists: (path) => path.replace(/\\/g, "/").endsWith("/lyrebird.exe"),
      isDirectory: (path) => path === dir,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.obfs4Bin?.replace(/\\/g, "/")).toMatch(/lyrebird\.exe$/);
  });

  it("lists directory candidates", () => {
    const list = ptAcquireCandidatesInDirectory("C:/PT");
    expect(list.some((p) => p.includes("lyrebird.exe"))).toBe(true);
  });
});
