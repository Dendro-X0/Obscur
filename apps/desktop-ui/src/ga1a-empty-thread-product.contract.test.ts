import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  GA1A,
  GA1A_GA_CLAIMABLE,
  GA1A_MAIN_SHELL_DUMP,
  GA1A_NAMED_ASK,
  GA1A_OWNER,
  GA1A_PASS_INVENT,
  GA1A_PROOF_GATE,
  GA1A_STAMP,
  GA1A_SURFACES,
} from "./ga1a-empty-thread-product";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA1a · empty thread product · ≠ MainShell dump · gaClaimable false", () => {
  it("pins design · frontend · invent false", () => {
    const design = "specs/backend/ga1-remaster-daily-depth-design-2026-12.md";
    const spec = "docs/frontend-spec-ga1a-empty-thread-product.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA1a");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:ga1a");
    expect(readText(spec)).toContain("messenger.empty");
    expect(GA1A).toBe(true);
    expect(GA1A_PASS_INVENT).toBe(false);
    expect(GA1A_MAIN_SHELL_DUMP).toBe(false);
    expect(GA1A_GA_CLAIMABLE).toBe(false);
    expect(GA1A_NAMED_ASK).toBe("GA1a empty thread product");
    expect(GA1A_PROOF_GATE).toBe("verify:ga1a");
    expect(GA1A_OWNER).toContain("EmptyThreadView");
    expect(GA1A_STAMP).toBe("ga1a");
    expect([...GA1A_SURFACES]).toEqual([
      "empty-thread-surface--ga1a",
      "messenger.empty",
    ]);
  });

  it("wires EmptyThreadView i18n · Files CTA · locale keys · no PWA dump", () => {
    const view = readText("apps/desktop-ui/src/private-trust/chrome/EmptyThreadView.tsx");
    expect(view).toContain("useRemasterI18n");
    expect(view).toContain("messenger.empty");
    expect(view).toContain("GA1A_STAMP");
    expect(view).toContain("empty-open-files");
    expect(view).not.toContain("@/app/features");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("onOpenFiles={props.quarantinePorts ? openFiles : undefined}");

    const en = JSON.parse(readText("apps/desktop-ui/src/i18n/locales/en.json")) as {
      translation: Record<string, string>;
    };
    expect(en.translation["messenger.empty.no-conversations.title"]).toBe("No conversations yet");
    expect(en.translation["messenger.empty.cta.openTrust"]).toBe("Open Trust");

    for (const locale of ["cn", "es", "fr", "de"] as const) {
      const bundle = JSON.parse(
        readText(`apps/desktop-ui/src/i18n/locales/${locale}.json`),
      ) as { translation: Record<string, string> };
      expect(bundle.translation["messenger.empty.cta.writeMessage"]).toBeTruthy();
    }

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("GA1a");
    expect(css).toContain("empty-thread-surface--ga1a");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga1a");

    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA1a");
  });
});
