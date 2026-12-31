import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  GA1E,
  GA1E_AV_INVENT,
  GA1E_GA_CLAIMABLE,
  GA1E_MAIN_SHELL_DUMP,
  GA1E_MEDIA_UPLOAD_PASS,
  GA1E_NAMED_ASK,
  GA1E_OWNER,
  GA1E_PASS_INVENT,
  GA1E_PROOF_GATE,
  GA1E_STAMP,
  GA1E_SURFACES,
} from "./ga1e-files-thread-attach";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA1e · Files↔thread attach · invent soak · gaClaimable false", () => {
  it("pins design · frontend · invent false", () => {
    const design = "specs/backend/ga1-remaster-daily-depth-design-2026-12.md";
    const spec = "docs/frontend-spec-ga1e-files-thread-attach.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA1e");
    expect(readText(spec)).toContain("verify:ga1e");
    expect(readText(spec)).toContain("files.");
    expect(GA1E).toBe(true);
    expect(GA1E_PASS_INVENT).toBe(false);
    expect(GA1E_MEDIA_UPLOAD_PASS).toBe(false);
    expect(GA1E_AV_INVENT).toBe(false);
    expect(GA1E_MAIN_SHELL_DUMP).toBe(false);
    expect(GA1E_GA_CLAIMABLE).toBe(false);
    expect(GA1E_NAMED_ASK).toBe("GA1e files thread attach");
    expect(GA1E_PROOF_GATE).toBe("verify:ga1e");
    expect(GA1E_OWNER).toContain("StorageDoor");
    expect(GA1E_STAMP).toBe("ga1e");
    expect([...GA1E_SURFACES]).toEqual([
      "files.title",
      "files.summary",
      "messenger.attach",
      "quarantine-send-chat",
    ]);
  });

  it("wires Files i18n · attach status soak · Send to chat · no PWA dump", () => {
    const header = readText("apps/desktop-ui/src/storage/FilesProductHeader.tsx");
    expect(header).toContain("useRemasterI18n");
    expect(header).toContain("files.title");
    expect(header).toContain("GA1E_STAMP");

    const summary = readText("apps/desktop-ui/src/storage/FilesSummaryStrip.tsx");
    expect(summary).toContain("files.summary");
    expect(summary).toContain("GA1E_STAMP");

    const empty = readText("apps/desktop-ui/src/storage/FilesEmptyState.tsx");
    expect(empty).toContain("files.empty.repo.title");
    expect(empty).toContain("useRemasterI18n");

    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(door).toContain("GA1E_STAMP");
    expect(door).toContain("files.sendToChat");
    expect(door).not.toContain("@/app/features");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("messenger.attach.saved");
    expect(home).not.toContain("quarantined · preview denied");

    const tile = readText("apps/desktop-ui/src/storage/VaultFileTile.tsx");
    expect(tile).toContain("sendToChatLabel");

    const en = JSON.parse(readText("apps/desktop-ui/src/i18n/locales/en.json")) as {
      translation: Record<string, string>;
    };
    expect(en.translation["files.honesty"]).toContain("Sandboxed files");
    expect(en.translation["messenger.attach.saved.one"]).toContain("{name}");

    for (const locale of ["cn", "es", "fr", "de"] as const) {
      const bundle = JSON.parse(
        readText(`apps/desktop-ui/src/i18n/locales/${locale}.json`),
      ) as { translation: Record<string, string> };
      expect(bundle.translation["files.sendToChat"]).toBeTruthy();
      expect(bundle.translation["messenger.attach.openFiles"]).toBeTruthy();
    }

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("GA1e");
    expect(css).toContain("files-product-header--ga1e");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga1e");

    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA1e");
  });
});
