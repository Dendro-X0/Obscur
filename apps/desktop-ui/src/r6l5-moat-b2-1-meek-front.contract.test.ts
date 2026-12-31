import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { MOAT_CLAIMABLE } from "./tor/tor-moat-honesty";
import { createGatewayMoatMeekFetch } from "./tor/tor-moat-rdsys-client";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6l5 Moat B2.1 meek-front", () => {
  it("design locks lyrebird meek_lite helper · claimable after L3 · no CAPTCHA invent", () => {
    const design = readText("specs/backend/r6l5-moat-b2-1-meek-front-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6l5-moat-b2-1-meek-front.md");
    expect(design).toContain("meek_lite");
    expect(design).toContain("/v1/moat/http");
    expect(design).toContain("1723079976.rsc.cdn77.org");
    expect(design).toContain("www.phpmyadmin.net");
    expect(design).toContain("moatClaimable true");
    expect(design).toMatch(/No CAPTCHA|no CAPTCHA/i);
    expect(design).not.toMatch(/Moat Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("meek_lite");
    expect(spec).toMatch(/data-moat-claimable=(true|false)/);
  });

  it("gateway moat_meek + UI prefer meek then clearnet", () => {
    const gateway = readText("apps/tor-gateway/src/moat_meek.rs");
    const http = readText("apps/tor-gateway/src/http.rs");
    const client = readText("apps/desktop-ui/src/tor/tor-moat-rdsys-client.ts");
    expect(gateway).toContain("parse_meek_cmethod_line");
    expect(gateway).toContain("meek_socks_proxy_url");
    expect(gateway).toContain("TOR_PT_CLIENT_TRANSPORTS");
    expect(http).toContain("\"/v1/moat/http\"");
    expect(client).toContain("createGatewayMoatMeekFetch");
    expect(client).toContain("meek_lite");
    expect(client).toContain("preferClearnet");
    expect(typeof createGatewayMoatMeekFetch).toBe("function");
    expect(MOAT_CLAIMABLE).toBe(true);
  });
});
