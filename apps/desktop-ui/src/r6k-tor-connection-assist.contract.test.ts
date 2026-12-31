import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { advanceTorConnectionAssist } from "./tor/tor-connection-assist";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6k Tor connection-assist", () => {
  it("design + frontend spec lock honesty · no Tor Verified invent", () => {
    const design = readText("specs/backend/r6k-tor-connection-assist-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6k-tor-connection-assist.md");
    expect(design).toContain("advanceTorConnectionAssist");
    expect(design).toContain("Tor Verified");
    expect(design).toMatch(/not\*\* claimed|≠ Tor Verified|Verified \*\*not\*\*/i);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-bridges-assist");
    expect(spec).toContain("≠ Tor Verified");
  });

  it("panel exposes assist in Basic without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    expect(panel).toContain('data-testid="tor-bridges-assist"');
    expect(panel).toContain("advanceTorConnectionAssist");
    expect(panel).toContain("onAssistBridges");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("assist never claims Ready or Verified Pass", () => {
    for (const step of ["idle", "obfs4", "snowflake", "prompt_import"] as const) {
      const result = advanceTorConnectionAssist(step);
      expect(result.honesty).toContain("≠ Tor Verified");
      expect(result.honesty).not.toMatch(/Verified\s*Pass/i);
      expect(result.honesty.toLowerCase()).not.toContain("bootstrap ready");
    }
  });
});
