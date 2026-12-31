import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { SHARE_CONTACT_WAVE_B_STAMP } from "./trust/share-contact-wave-b";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Share Contact Wave B · Share Me dual-lane", () => {
  it("stamps helpers + dialog + Trust/Network wiring", () => {
    expect(SHARE_CONTACT_WAVE_B_STAMP).toBe("scwb");

    const dialog = readText("apps/desktop-ui/src/trust/ShareContactDialog.tsx");
    expect(dialog).toContain("trust-share-contact-dialog");
    expect(dialog).toContain("trust-share-lane-person");
    expect(dialog).toContain("trust-share-lane-remote");
    expect(dialog).toContain("trust-share-copy-link");
    expect(dialog).toContain("trust-share-copy-ob2");
    expect(dialog).toContain("SHARE_CONTACT_WAVE_B_STAMP");
    expect(dialog).toContain("buildContactCardDeepLink");
    expect(dialog).toContain("encodeFriendCodeV2");

    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("ShareContactDialog");
    expect(door).toContain("trust-share-me-open");
    expect(door).toContain("shareMeRequestId");

    const network = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(network).toContain("onShareMe");
    expect(network).toContain("shareMeRequestId");

    const chrome = readText("apps/desktop-ui/src/donor/NetworkDirectoryChromeSurface.tsx");
    expect(chrome).toContain("network-action-share-me");

    const design = readText("specs/backend/share-contact-wave-b-design-2026-12.md");
    expect(design).toContain("L-DUAL-LANE");
    expect(design).toContain("L-ROUND-TRIP");
    expect(design).toContain("scwb");

    const frontend = readText("docs/frontend-spec-share-contact-wave-b.md");
    expect(frontend).toContain("Add you on purpose");
    expect(frontend).toContain("trust-share-copy-ob2");
  });
});
