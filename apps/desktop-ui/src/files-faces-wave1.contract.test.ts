import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  FILES_FACES_WAVE1,
  FILES_FACES_WAVE1_AV_PASS,
  FILES_FACES_WAVE1_MAIN_SHELL_DUMP,
  FILES_FACES_WAVE1_NAMED_ASK,
  FILES_FACES_WAVE1_OWNER,
  FILES_FACES_WAVE1_PASS_INVENT,
  FILES_FACES_WAVE1_PIP_PASS,
  FILES_FACES_WAVE1_PRODUCTION_DHT,
  FILES_FACES_WAVE1_PROOF_GATE,
  FILES_FACES_WAVE1_SOFT_L3_INVENT,
  FILES_FACES_WAVE1_SPEED_PASS,
  FILES_FACES_WAVE1_STAMP,
  FILES_FACES_WAVE1_SURFACES,
} from "./files-faces-wave1";
import { classifyVaultMediaKind, countVaultMediaByKind } from "./storage/vault-media-kind";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("files faces Wave 1 · vault · preview · thread cards", () => {
  it("pins design · frontend · honesty", () => {
    const design = "specs/backend/files-faces-wave1-design-2026-12.md";
    const spec = "docs/frontend-spec-files-faces-wave1.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-NO-INVENT-PASS");
    expect(readText(design)).toContain("VaultPreviewDoor");
    expect(readText(spec)).toContain("verify:files-faces-wave1");
    expect(readText(spec)).toContain("vault-preview--ffw1");
    expect(FILES_FACES_WAVE1).toBe(true);
    expect(FILES_FACES_WAVE1_PASS_INVENT).toBe(false);
    expect(FILES_FACES_WAVE1_AV_PASS).toBe(false);
    expect(FILES_FACES_WAVE1_PRODUCTION_DHT).toBe(false);
    expect(FILES_FACES_WAVE1_SOFT_L3_INVENT).toBe(false);
    expect(FILES_FACES_WAVE1_MAIN_SHELL_DUMP).toBe(false);
    expect(FILES_FACES_WAVE1_PIP_PASS).toBe(false);
    expect(FILES_FACES_WAVE1_SPEED_PASS).toBe(false);
    expect(FILES_FACES_WAVE1_NAMED_ASK).toBe("files faces Wave 1");
    expect(FILES_FACES_WAVE1_PROOF_GATE).toBe("verify:files-faces-wave1");
    expect(FILES_FACES_WAVE1_OWNER).toContain("VaultPreviewDoor");
    expect(FILES_FACES_WAVE1_STAMP).toBe("ffw1");
    expect(FILES_FACES_WAVE1_SURFACES).toEqual([
      "vault-chrome--ffw1",
      "vault-media-tile--ffw1",
      "vault-preview--ffw1",
      "thread-attachment-card--ffw1",
    ]);
  });

  it("classifies vault media kinds", () => {
    expect(classifyVaultMediaKind("image/png")).toBe("image");
    expect(classifyVaultMediaKind("video/mp4")).toBe("video");
    expect(classifyVaultMediaKind("audio/mpeg")).toBe("audio");
    expect(classifyVaultMediaKind("application/pdf")).toBe("other");
    expect(countVaultMediaByKind([
      { mimeType: "image/jpeg" },
      { mimeType: "video/webm" },
      { mimeType: "audio/ogg" },
      { mimeType: "text/plain" },
    ])).toEqual({ all: 4, image: 1, video: 1, audio: 1, other: 1 });
  });

  it("wires Vault chrome · preview · thread card · no features dump", () => {
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(door).toContain("VaultChromeHeader");
    expect(door).toContain("FILES_FACES_WAVE1_STAMP");
    expect(door).toContain("visibleQuarantineItems");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const chrome = readText("apps/desktop-ui/src/storage/VaultChromeHeader.tsx");
    expect(chrome).toContain("vault-chrome--ffw1");
    expect(chrome).toContain("vault-secure-upload");
    expect(chrome).not.toMatch(/from ["']@\/app\/features/);

    const tile = readText("apps/desktop-ui/src/storage/VaultFileTile.tsx");
    expect(tile).toContain("vault-media-tile--ffw1");
    expect(tile).toContain("vault-file-tile-menu");
    expect(tile).toContain("classifyVaultMediaKind");

    const preview = readText("apps/desktop-ui/src/storage/VaultPreviewDoor.tsx");
    expect(preview).toContain("vault-preview--ffw1");
    expect(preview).toContain("vault-preview-video");
    expect(preview).toContain("vault-preview-audio");
    expect(preview).toContain("PiP / speed");

    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("VaultPreviewDoor");
    expect(panel).toContain("onFavoriteHonesty");

    const bubble = readText("apps/desktop-ui/src/donor/MessageBubbleSurface.tsx");
    expect(bubble).toContain("ThreadAttachmentCard");
    expect(bubble).toContain("mimeType");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("mimeType: message.attachment.mimeType");
    expect(home).toContain("onSaveToVaultHonesty");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("vault-chrome--ffw1");
    expect(css).toContain("vault-preview-overlay");
    expect(css).toContain("thread-attachment-card--ffw1");
  });
});
