import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { INVITATIONS_INBOX_WAVE_C_STAMP } from "./trust/invitations-inbox-wave-c";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Invitations Inbox Wave C · consent face", () => {
  it("stamps helpers + invitation row + TrustDoor wiring", () => {
    expect(INVITATIONS_INBOX_WAVE_C_STAMP).toBe("iiwc");

    const row = readText("apps/desktop-ui/src/trust/TrustInvitationRow.tsx");
    expect(row).toContain("trust-invitation-");
    expect(row).toContain("trust-block-invite-");
    expect(row).toContain("trust-ignore-invite-");
    expect(row).toContain("formatPubkeyFingerprintCue");
    expect(row).toContain("INVITATIONS_INBOX_WAVE_C_STAMP");
    expect(row).toContain("Accept");
    expect(row).toContain("Block");
    expect(row).toContain("Ignore");

    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("TrustInvitationRow");
    expect(door).toContain("trust-invitations-inbox");
    expect(door).toContain("INVITATIONS_INBOX_WAVE_C_STAMP");
    expect(door).toContain("onIgnore");
    expect(door).toContain("Waiting on you");

    const empty = readText("apps/desktop-ui/src/trust/TrustEmptyState.tsx");
    expect(empty).toContain("fingerprint");
    expect(empty).toContain("Accept, Block, or Ignore");

    const design = readText("specs/backend/invitations-inbox-wave-c-design-2026-12.md");
    expect(design).toContain("L-CONSENT-INBOX");
    expect(design).toContain("L-FINGERPRINT");
    expect(design).toContain("iiwc");

    const frontend = readText("docs/frontend-spec-invitations-inbox-wave-c.md");
    expect(frontend).toContain("trust-invitations-inbox");
    expect(frontend).toContain("trust-block-invite-");
  });
});
