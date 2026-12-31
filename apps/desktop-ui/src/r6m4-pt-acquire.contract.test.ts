import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { PT_GUIDE_STEPS } from "./tor/tor-pt-guide-honesty";
import { describePtAcquireHonesty, classifyPtAcquirePath } from "./tor/tor-pt-acquire";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6m4 PT acquire file-pick", () => {
  it("design + frontend spec lock · no silent download · no Pass invent", () => {
    const design = readText("specs/backend/r6m4-pt-acquire-file-pick-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6m4-pt-acquire.md");
    expect(design).toContain("User pick only");
    expect(design).toContain("/v1/tor/pt");
    expect(design).not.toMatch(/PT install\s*\*\*Pass\*\*/);
    expect(design).toContain("silent");
    expect(spec).toContain("tor-pt-acquire-pick");
    expect(spec).toContain("≠ PT install Pass");
  });

  it("panel wires pick buttons without PWA features or silent fetch of PT binaries", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const helper = readText("apps/desktop-ui/src/tor/tor-pt-acquire.ts");
    expect(panel).toContain('data-testid="tor-pt-acquire-pick"');
    expect(panel).toContain('data-testid="tor-pt-acquire-pick-folder"');
    expect(panel).toContain('data-testid="tor-pt-acquire-status"');
    expect(panel).toContain("/v1/tor/pt");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(helper).not.toMatch(/\bfetch\s*\(|XMLHttpRequest|https:\/\//);
    expect(helper).toContain("≠ PT install Pass");
  });

  it("guide includes acquire-pick step · honesty refuses Pass", () => {
    expect(PT_GUIDE_STEPS.some((s) => s.id === "acquire-pick")).toBe(true);
    const ok = classifyPtAcquirePath("/tmp/lyrebird", { fileExists: () => true });
    expect(ok.ok).toBe(true);
    if (!ok.ok) {
      return;
    }
    const honesty = describePtAcquireHonesty(ok);
    expect(honesty).toContain("≠ PT install Pass");
    expect(honesty).toContain("≠ Tor Verified invent");
  });

  it("gateway exposes pt override routes", () => {
    const http = readText("apps/tor-gateway/src/http.rs");
    expect(http).toContain('"/v1/tor/pt"');
    expect(http).toContain("set_pt_override");
  });
});
