import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR2 · auth + messenger human polish · ≠ Pass invent", () => {
  it("design + frontend spec", () => {
    const design = "specs/backend/human-first-remaster-hfr2-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr2.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("HFR2");
    expect(readText(design)).toContain("AuthDoor");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr2");
    expect(readText(spec)).toContain("Messages never invent contacts");
  });

  it("AuthDoor human ledes · hfr2 stamp · no AuthGateway jargon", () => {
    const auth = readText("apps/desktop-ui/src/auth/AuthDoor.tsx");
    // HFR7 owns unlock/create ledes · shell-ready/bind retain hfr2 stamp.
    expect(auth).toContain('data-obscur-visual="hfr2"');
    expect(auth).toContain("HUMAN_FIRST_HFR7_UNLOCK_LEDE");
    expect(auth).toContain("HUMAN_FIRST_HFR7_CREATE_LEDE");
    expect(auth).toContain("Finish device setup");
    const hfr7 = readText("apps/desktop-ui/src/human-first-remaster-hfr7.ts");
    expect(hfr7).toContain("Enter your passphrase to open Obscur");
    expect(hfr7).toContain("Choose a passphrase for this device");
    expect(auth).not.toContain("Unlock gate matched AuthGateway");
    expect(auth).not.toContain("Plane 3 path");
    expect(auth).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Empty + shell human copy · invent footer lab-soak · atmosphere CSS", () => {
    const empty = readText("apps/desktop-ui/src/private-trust/chrome/EmptyThreadView.tsx");
    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    // EmptyThreadView is i18n-backed · pin honesty + Trust CTA on locale + CTA testid.
    expect(empty).toContain('t(`messenger.empty.${props.variant}.description`)');
    expect(empty).toContain('data-testid="empty-open-trust"');
    expect(en).toContain("Messages never invent contacts");
    expect(en).toContain("Add someone in Trust first");
    expect(empty).not.toContain("methods ≠ Continuity Pass");
    expect(empty).not.toContain("Home ACK accepted ≠ delivered");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const hfr9 = readText("apps/desktop-ui/src/human-first-remaster-hfr9.ts");
    // HFR9 owns shell ledes · Network (not Trust door) holds people.
    expect(home).toContain("HUMAN_FIRST_HFR9_SHELL_LEDES");
    expect(hfr9).toContain("Your private chats — people you trust live in Network");
    expect(home).toMatch(/pt-delivery-honesty[\s\S]*data-lab-soak-panel="true"/);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR2");
    expect(css).toContain("auth-create-meta");
    expect(css).toContain(".pt-shell-lede");
    expect(readText("apps/desktop-ui/src/App.tsx")).toContain("RemasterStageLoading");
    expect(readText("apps/desktop-ui/src/App.tsx")).toContain("private-trust-home-suspense");
    expect(home).not.toMatch(/from ["']@\/app\/features/);
  });

  it("verify wired", () => {
    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr2\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr2.contract.test.ts",
    );
  });
});
