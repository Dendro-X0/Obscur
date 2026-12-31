import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  GA1D,
  GA1D_GA_CLAIMABLE,
  GA1D_MAIN_SHELL_DUMP,
  GA1D_NAMED_ASK,
  GA1D_OWNER,
  GA1D_PASS_INVENT,
  GA1D_PRESENCE_SYNC_PASS,
  GA1D_PROOF_GATE,
  GA1D_STAMP,
  GA1D_SURFACES,
  GA1D_TYPING_SYNC_PASS,
  presentLastSeenLabel,
  presentTypingIndicatorLabel,
} from "./ga1d-typing-presence-chrome";
import { formatLastSeenLabel } from "./private-trust/chrome/format-last-seen-label";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA1d · typing/presence chrome · local-only · gaClaimable false", () => {
  it("pins design · frontend · invent false", () => {
    const design = "specs/backend/ga1-remaster-daily-depth-design-2026-12.md";
    const spec = "docs/frontend-spec-ga1d-typing-presence-chrome.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA1d");
    expect(readText(spec)).toContain("verify:ga1d");
    expect(readText(spec)).toContain("messenger.presence");
    expect(GA1D).toBe(true);
    expect(GA1D_PASS_INVENT).toBe(false);
    expect(GA1D_TYPING_SYNC_PASS).toBe(false);
    expect(GA1D_PRESENCE_SYNC_PASS).toBe(false);
    expect(GA1D_MAIN_SHELL_DUMP).toBe(false);
    expect(GA1D_GA_CLAIMABLE).toBe(false);
    expect(GA1D_NAMED_ASK).toBe("GA1d typing presence chrome");
    expect(GA1D_PROOF_GATE).toBe("verify:ga1d");
    expect(GA1D_OWNER).toContain("PrivateTrustHome");
    expect(GA1D_STAMP).toBe("ga1d");
    expect([...GA1D_SURFACES]).toEqual([
      "messenger.typing",
      "messenger.presence",
      "typing-indicator-surface",
      "presence-label-surface",
    ]);
  });

  it("wires presenters · PrivateTrustHome densify · locales · no PWA dump", () => {
    const t = (key: string) => {
      const en = JSON.parse(readText("apps/desktop-ui/src/i18n/locales/en.json")) as {
        translation: Record<string, string>;
      };
      return en.translation[key] ?? key;
    };
    expect(presentTypingIndicatorLabel("Ada", t)).toBe("Ada is typing…");
    expect(presentTypingIndicatorLabel("  ", t)).toBe("");
    const online = formatLastSeenLabel(Date.now() - 5_000, Date.now());
    expect(presentLastSeenLabel(online, t)).toBe("online");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("presentTypingIndicatorLabel");
    expect(home).toContain("presentLastSeenLabel");
    expect(home).toContain("GA1D_STAMP");
    expect(home).toContain("messenger.typing.localHonesty");
    expect(home).toContain("messenger.presence.localHonesty");
    expect(home).not.toContain("formatTypingIndicatorLabel(");
    expect(home).not.toContain("@/app/features");

    for (const locale of ["en", "cn", "es", "fr", "de"] as const) {
      const bundle = JSON.parse(
        readText(`apps/desktop-ui/src/i18n/locales/${locale}.json`),
      ) as { translation: Record<string, string> };
      expect(bundle.translation["messenger.typing.peer"]).toContain("{name}");
      expect(bundle.translation["messenger.presence.seen.m"]).toContain("{n}");
    }

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("GA1d");
    expect(css).toContain("typing-indicator-surface--ga1d");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga1d");

    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA1d");
  });
});
