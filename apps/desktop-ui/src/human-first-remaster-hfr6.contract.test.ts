import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR6,
  HUMAN_FIRST_HFR6_CALLS_HONESTY,
  HUMAN_FIRST_HFR6_CALLS_TITLE,
  HUMAN_FIRST_HFR6_CALL_HISTORY_SUB,
  HUMAN_FIRST_HFR6_CALL_PREF_COPY,
  HUMAN_FIRST_HFR6_DIAL_RESET_STATUS,
  HUMAN_FIRST_HFR6_NAMED_ASK,
  HUMAN_FIRST_HFR6_OWNER,
  HUMAN_FIRST_HFR6_PASS_INVENT,
  HUMAN_FIRST_HFR6_PROOF_GATE,
  HUMAN_FIRST_HFR6_SFU_VIDEO_CLAIMABLE,
} from "./human-first-remaster-hfr6";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";
import { remasterRingTimeoutHumanCopy } from "./voice/remaster-voice-defaults";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR6 · stranger Calls human face · ≠ Pass invent", () => {
  it("pins design · frontend · claimable false", () => {
    const design = "specs/backend/human-first-remaster-hfr6-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr6.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("HFR6");
    expect(readText(design)).toContain("L-HUMAN-COPY");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr6");
    expect(readText(spec)).toContain("settings-calls-product-header");
    expect(HUMAN_FIRST_HFR6).toBe(true);
    expect(HUMAN_FIRST_HFR6_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR6_SFU_VIDEO_CLAIMABLE).toBe(false);
    expect(HUMAN_FIRST_HFR6_NAMED_ASK).toBe("human-first-remaster HFR6");
    expect(HUMAN_FIRST_HFR6_PROOF_GATE).toBe("verify:human-first-remaster-hfr6");
    expect(HUMAN_FIRST_HFR6_OWNER).toContain("SettingsDoor");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr6");
  });

  it("Calls stranger ledes human · lab panels still soak-marked", () => {
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain('testId="settings-calls-product-header"');
    expect(settings).toContain("settings.calls.title");
    expect(settings).toContain("settings.calls.honesty");
    expect(settings).toContain("remasterRingTimeoutHumanCopy");
    expect(settings).toContain("HUMAN_FIRST_HFR6_CALL_PREF_COPY");
    expect(settings).toContain("settings.calls.history");
    expect(settings).toContain("HUMAN_FIRST_HFR6_DIAL_RESET_STATUS");
    expect(HUMAN_FIRST_HFR6_CALLS_TITLE).toBe("Calls");
    expect(HUMAN_FIRST_HFR6_CALLS_HONESTY).toContain("Voice preferences");
    expect(HUMAN_FIRST_HFR6_CALL_PREF_COPY).toContain("Default call type");
    expect(HUMAN_FIRST_HFR6_CALL_HISTORY_SUB).toContain("Recent 1:1");
    expect(HUMAN_FIRST_HFR6_DIAL_RESET_STATUS).toBe("Preferred dial reset to voice");
    const en = JSON.parse(readText("apps/desktop-ui/src/i18n/locales/en.json")) as {
      translation: Record<string, string>;
    };
    expect(en.translation["settings.calls.title"]).toBe(HUMAN_FIRST_HFR6_CALLS_TITLE);
    expect(en.translation["settings.calls.honesty"]).toBe(HUMAN_FIRST_HFR6_CALLS_HONESTY);
    expect(en.translation["settings.calls.history.subtitle"]).toBe(
      HUMAN_FIRST_HFR6_CALL_HISTORY_SUB,
    );
    expect(settings).not.toContain("remasterRingTimeoutHonesty");
    expect(settings).not.toContain(
      "Local preference · video usable not claimed · conference invent not claimed",
    );
    expect(settings).not.toContain(
      "1:1 kernel records via persistence · ≠ conference invent · Soft L3 Fixed not claimed.",
    );
    expect(settings).not.toContain(
      "Preferred dial reset to voice · Soft L3 invent not claimed",
    );
    expect(settings).not.toMatch(/from ["']@\/app\/features/);

    const humanRing = remasterRingTimeoutHumanCopy();
    expect(humanRing).toContain("45 seconds");
    expect(humanRing).not.toMatch(/invent|Soft L3/i);

    const sfu = readText("apps/desktop-ui/src/voice/SfuHonestyPanel.tsx");
    expect(sfu).toContain('data-lab-soak-panel="true"');
    const media = readText("apps/desktop-ui/src/voice/MediaPartialHonestyPanel.tsx");
    expect(media).toContain('data-lab-soak-panel="true"');
    const conference = readText("apps/desktop-ui/src/voice/ConferenceRoomPanel.tsx");
    expect(conference).toContain('data-lab-soak-panel="true"');
  });

  it("checkpoint · verify wired · demo kit checklist", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-human-first-remaster-hfr6.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");

    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr6\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr6.contract.test.ts",
    );
    expect(
      readText("docs/assets/demo/human-first-remaster-2026-12/presenter-checklist.md"),
    ).toContain("HFR6");
  });
});
