import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR22,
  HUMAN_FIRST_HFR22_CONTINUITY_PASS_INVENT,
  HUMAN_FIRST_HFR22_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR22_NAMED_ASK,
  HUMAN_FIRST_HFR22_OWNER,
  HUMAN_FIRST_HFR22_PASS_INVENT,
  HUMAN_FIRST_HFR22_PROOF_GATE,
  HUMAN_FIRST_HFR22_SFU_VIDEO_PASS_INVENT,
  HUMAN_FIRST_HFR22_STAMP,
  HUMAN_FIRST_HFR22_SURFACES,
} from "./human-first-remaster-hfr22";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR22 · transient/call overlays · ≠ SFU video Pass invent", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr22-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr22.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("transient");
    expect(readText(design)).toContain("MainShell");
    expect(readText(design).toLowerCase()).toContain("sfu");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr22");
    expect(readText(spec)).toContain("RemasterToastHost");
    expect(readText(spec)).toContain("voice-call-overlay");
    expect(HUMAN_FIRST_HFR22).toBe(true);
    expect(HUMAN_FIRST_HFR22_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR22_CONTINUITY_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR22_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR22_SFU_VIDEO_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR22_NAMED_ASK).toBe("human-first-remaster HFR22");
    expect(HUMAN_FIRST_HFR22_PROOF_GATE).toBe("verify:human-first-remaster-hfr22");
    expect(HUMAN_FIRST_HFR22_OWNER).toContain("RemasterToastHost");
    expect(HUMAN_FIRST_HFR22_STAMP).toBe("hfr22");
    expect([...HUMAN_FIRST_HFR22_SURFACES]).toEqual([
      "RemasterToastHost",
      "RemasterConfirmDialog",
      "MediaDeviceConsentDialog",
      "RemasterBusyProgress",
      "voice-call-overlay",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr22");
  });

  it("wires toast · confirm · consent · progress · call overlay · no PWA dump", () => {
    const toastHost = readText("apps/desktop-ui/src/shell/RemasterToastHost.tsx");
    expect(toastHost).toContain("ToastContainer");
    expect(toastHost).toContain("useToasts");
    expect(toastHost).toContain('position="bottom-right"');
    expect(toastHost).not.toContain('position="top-right"');
    expect(toastHost).toContain("HUMAN_FIRST_HFR22_STAMP");
    expect(toastHost).not.toContain("@/app/features");

    const kitToast = readText("packages/ui-kit/src/components/toast.tsx");
    expect(kitToast).toContain('position ?? "bottom-right"');
    expect(kitToast).toContain('position: "bottom-right"');

    const confirm = readText("apps/desktop-ui/src/shell/RemasterConfirmDialog.tsx");
    expect(confirm).toContain("ConfirmDialog");
    expect(confirm).toContain("remaster-confirm-dialog");

    const consent = readText("apps/desktop-ui/src/shell/MediaDeviceConsentDialog.tsx");
    expect(consent).toContain("media-device-consent");
    expect(consent).toContain("data-lab-soak-panel");
    expect(consent.toLowerCase()).not.toMatch(/\bsandbox\b/);

    const progress = readText("apps/desktop-ui/src/shell/RemasterBusyProgress.tsx");
    expect(progress).toContain("Progress");
    expect(progress).toContain("remaster-busy-progress");

    const voice = readText("apps/desktop-ui/src/voice/VoiceDock.tsx");
    expect(voice).toContain("voice-call-overlay");
    expect(voice).toContain("HUMAN_FIRST_HFR22_STAMP");
    expect(voice).toContain("RemasterBusyProgress");
    expect(voice).toContain('data-lab-soak-panel="true"');
    expect(voice).not.toContain("@/app/features");

    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("RemasterToastHost");
    expect(app).toContain("RemasterToastHost");
    expect(app).not.toContain("@/app/features");

    const pth = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(pth).toContain("RemasterConfirmDialog");
    expect(pth).toContain("MediaDeviceConsentDialog");
    expect(pth).toContain("chats-clear-history-confirm");
    expect(pth).toContain("toast.success");
    expect(pth).not.toContain("@/app/features");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR22");
    expect(css).toContain("voice-call-overlay");
    expect(css).toContain("remaster-toast-host");
    expect(css).toContain("[data-toast-position]");
    expect(css).toContain(":not([data-toast-position])");
    expect(css).toContain("remaster-busy-progress");

    const kitConfirm = readText("packages/ui-kit/src/components/confirm-dialog.tsx");
    expect(kitConfirm).toContain("contentTestId");
    expect(kitConfirm).toContain("confirmTestId");

    const master = readText("design-system/MASTER.md");
    expect(master).toContain("HFR22");

    const theme = readText("apps/desktop-ui/src/shell/remaster-theme.ts");
    expect(theme).toContain("HUMAN_FIRST_HFR24_STAMP");
    expect(theme).not.toMatch(/\bMainShell\b/);
  });
});
