#!/usr/bin/env node
/**
 * Named ask: operator tagged-build cold-run
 * Launch beta.12-matching release exe with CDP · stranger unlock/create · doors.
 * ≠ invent operatorColdRunPass / packagedDemo Pass / HFR face on tagged NSIS.
 *
 *   node scripts/operator-tagged-build-cold-run.mjs
 *   OBSCUR_CDP_PORT=9240 OBSCUR_OCR_PASSPHRASE=lab-unlock node scripts/operator-tagged-build-cold-run.mjs
 */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  formatNoObscurPageError,
  pickAppPageFromBrowser,
  waitForAppPageFromBrowser,
} from "./lib/cdp-app-page.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pwaDir = path.join(repoRoot, "apps", "pwa");
const requireFromPwa = createRequire(path.join(pwaDir, "package.json"));

const EXPECTED_TAG = "v2.0.0-beta.12";
const EXPECTED_NSIS_SHA256 =
  "ff122f936f257acc7d531ae585db70040e19ac26d67fd33f20cd5abda11285b1";
const NSIS = path.join(repoRoot, "release-assets", "windows", "Obscur_2.0.0_x64-setup.exe");
const EXE = path.join(
  repoRoot,
  "apps",
  "desktop",
  "src-tauri",
  "target",
  "release",
  "obscur_desktop_app.exe",
);
const CDP_PORT = process.env.OBSCUR_CDP_PORT ?? "9240";
const CDP = process.env.OBSCUR_CDP_URL ?? `http://127.0.0.1:${CDP_PORT}`;
const PASSPHRASE = process.env.OBSCUR_OCR_PASSPHRASE ?? "lab-unlock";
const outJson = path.join(repoRoot, "docs", "handoffs", "operator-tagged-build-cold-run-latest.json");
const outMd = path.join(repoRoot, "docs", "handoffs", "operator-tagged-build-cold-run-latest.md");

function loadPlaywright() {
  try {
    return requireFromPwa("playwright");
  } catch {
    return requireFromPwa("@playwright/test");
  }
}

function sha256File(filePath) {
  const hash = createHash("sha256");
  hash.update(fs.readFileSync(filePath));
  return hash.digest("hex");
}

async function probeCdp(cdpUrl) {
  try {
    const response = await fetch(`${cdpUrl.replace(/\/$/, "")}/json/version`, {
      signal: AbortSignal.timeout(2500),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function waitForCdp(cdpUrl, timeoutMs = 45_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await probeCdp(cdpUrl)) {
      return true;
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  return false;
}

async function visible(page, testId) {
  try {
    return await page.getByTestId(testId).first().isVisible({ timeout: 2500 });
  } catch {
    return false;
  }
}

async function ensureShellReady(page) {
  if (await visible(page, "private-trust-home") || await visible(page, "auth-door-shell-ready")) {
    return "already_ready";
  }
  if (await visible(page, "auth-door-locked")) {
    await page.locator("#auth-unlock-passphrase").fill(PASSPHRASE).catch(() => undefined);
    await page.getByTestId("auth-unlock-submit").click().catch(async () => {
      await page.getByRole("button", { name: /Unlock/i }).click().catch(() => undefined);
    });
    const unlockDeadline = Date.now() + 45_000;
    while (Date.now() < unlockDeadline) {
      if (await visible(page, "private-trust-home") || await visible(page, "auth-door-shell-ready")) {
        return "unlocked";
      }
      await page.waitForTimeout(400);
    }
    const switchCreate = page.getByTestId("auth-switch-create");
    if (await switchCreate.count()) {
      await switchCreate.click().catch(() => undefined);
      await page.waitForTimeout(300);
    }
  }
  if (await visible(page, "auth-door-create")) {
    await page.getByTestId("auth-create-passphrase").fill(PASSPHRASE);
    await page.getByTestId("auth-create-passphrase-confirm").fill(PASSPHRASE);
    await page.getByTestId("auth-create-submit").click();
    const deadline = Date.now() + 90_000;
    while (Date.now() < deadline) {
      if (await visible(page, "private-trust-home") || await visible(page, "auth-door-shell-ready")) {
        return "created";
      }
      await page.waitForTimeout(400);
    }
    return "create_timeout";
  }
  return "no_auth_surface";
}

function writeReport(report) {
  fs.mkdirSync(path.dirname(outJson), { recursive: true });
  fs.writeFileSync(outJson, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  const steps = Object.entries(report.steps ?? {})
    .map(([k, v]) => `| ${k} | ${v} |`)
    .join("\n");
  const matrix = Object.entries(report.matrix ?? {})
    .map(([k, v]) => `- ${k}: **${v}**`)
    .join("\n");
  fs.writeFileSync(
    outMd,
    [
      "# Operator tagged-build cold-run",
      "",
      `- Captured: ${report.capturedAt}`,
      `- Verdict: **${report.verdict}**`,
      report.reason ? `- Reason: ${report.reason}` : "",
      `- Tag: \`${report.tag}\``,
      `- Surface: \`${report.surface}\``,
      `- CDP: \`${report.cdp}\``,
      report.pageUrl ? `- Page: \`${report.pageUrl}\`` : "",
      report.authStep ? `- Auth step: \`${report.authStep}\`` : "",
      `- NSIS SHA256 match: **${report.nsisShaMatch}**`,
      `- operatorColdRunPass: **false**`,
      `- packagedDemoClaimable: **false**`,
      "",
      "## Steps",
      "",
      "| Step | Result |",
      "|------|--------|",
      steps,
      "",
      "## Matrix",
      "",
      matrix,
      "",
      "## Honesty",
      "",
      ...(report.honesty ?? []).map((line) => `- ${line}`),
      "",
      "## Non-claims",
      "",
      ...(report.nonClaims ?? []).map((line) => `- ${line}`),
      "",
      "Spec: `specs/backend/operator-tagged-build-cold-run-design-2026-12.md`",
      "",
    ].filter(Boolean).join("\n"),
    "utf8",
  );
}

async function main() {
  const matrix = {
    nsisPresent: false,
    nsisShaMatch: false,
    exePresent: false,
    cdpAttach: false,
    remasterUrl: false,
    titleObscur: false,
    authOrShell: false,
    shellReady: false,
    demoFaceOn: false,
    productDoors: false,
    trustDoor: false,
    settingsDoor: false,
    labSoakVisible: false,
  };
  const steps = {
    "1_launch": "owed",
    "2_unlock_shell": "owed",
    "3_list_or_empty": "owed",
    "4_trust": "owed",
    "5_settings": "owed",
    "6_continuity_optional": "Skip",
    "7_voice_optional": "Skip",
    "8_quit_relaunch": "Partial · not automated this tip",
  };
  const nonClaims = [
    "operatorColdRunPass marketing invent",
    "packagedDemoClaimable invent",
    "HFR1–HFR5 face on v2.0.0-beta.12 NSIS",
    "Soft L3 Fixed invent",
    "Tor Verified",
    "Matrix promote",
    "SFU video Pass",
    "GA",
  ];
  const honesty = [
    "Tagged build = published Official Beta · HEAD may include HFR1–HFR5 not in this installer",
    "Tor OFF for this cold-run · demo face default on",
    "Smoke Landed ≠ invent marketing Pass",
  ];

  const report = {
    capturedAt: new Date().toISOString(),
    verdict: "Blocked",
    reason: "",
    tag: EXPECTED_TAG,
    surface: "release-exe",
    cdp: CDP,
    pageUrl: "",
    authStep: "",
    nsisShaMatch: false,
    nsisSha256: "",
    operatorColdRunPass: false,
    packagedDemoClaimable: false,
    matrix,
    steps,
    honesty,
    nonClaims,
  };

  if (!fs.existsSync(NSIS)) {
    report.reason = `Missing NSIS: ${NSIS}`;
    writeReport(report);
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = 2;
    return;
  }
  matrix.nsisPresent = true;
  const nsisSha = sha256File(NSIS).toLowerCase();
  report.nsisSha256 = nsisSha;
  matrix.nsisShaMatch = nsisSha === EXPECTED_NSIS_SHA256;
  report.nsisShaMatch = matrix.nsisShaMatch;
  if (!matrix.nsisShaMatch) {
    report.reason = `NSIS SHA mismatch · expected ${EXPECTED_NSIS_SHA256} · got ${nsisSha}`;
    writeReport(report);
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = 2;
    return;
  }

  if (!fs.existsSync(EXE)) {
    report.reason = `Missing release exe: ${EXE}`;
    writeReport(report);
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = 2;
    return;
  }
  matrix.exePresent = true;

  let child = null;
  let browser = null;
  try {
    if (!(await probeCdp(CDP))) {
      // Release WebView2 needs browser args env (same pattern as r-account-*-cdp soaks).
      // Also set OBSCUR_CDP_MAIN so Tauri release opt-in stamps the main window.
      child = spawn(EXE, [], {
        cwd: path.dirname(EXE),
        env: {
          ...process.env,
          OBSCUR_CDP_MAIN: CDP_PORT,
          WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: `--remote-debugging-port=${CDP_PORT}`,
          OBSCUR_DEMO_FACE: process.env.OBSCUR_DEMO_FACE ?? "1",
        },
        detached: false,
        stdio: "ignore",
        windowsHide: true,
      });
      steps["1_launch"] = "spawned";
      const up = await waitForCdp(CDP, 90_000);
      if (!up) {
        report.reason = `Release exe spawned but no CDP at ${CDP}`;
        steps["1_launch"] = "Fail · no CDP";
        writeReport(report);
        console.log(JSON.stringify(report, null, 2));
        process.exitCode = 2;
        return;
      }
    } else {
      steps["1_launch"] = "CDP already up";
    }
    matrix.cdpAttach = true;
    steps["1_launch"] = "Pass";

    const { chromium } = loadPlaywright();
    browser = await chromium.connectOverCDP(CDP);
    let page = await pickAppPageFromBrowser(browser, "http://tauri.localhost");
    if (!page) {
      page = await waitForAppPageFromBrowser(browser, {
        appBase: "http://tauri.localhost",
        timeoutMs: 20_000,
      });
    }
    if (!page) {
      page = await waitForAppPageFromBrowser(browser, { timeoutMs: 10_000 });
    }
    if (!page) {
      throw new Error(formatNoObscurPageError(browser, CDP));
    }

    report.pageUrl = page.url();
    matrix.remasterUrl = /tauri\.localhost|tauri:\/\//i.test(report.pageUrl);
    const title = await page.title();
    matrix.titleObscur = /obscur/i.test(title);
    matrix.authOrShell = (
      await visible(page, "auth-door-shell-ready")
      || await visible(page, "auth-door-create")
      || await visible(page, "auth-door-locked")
      || await visible(page, "private-trust-home")
    );

    const demoFace = await page.evaluate(() => {
      const el = document.querySelector("[data-demo-face]");
      return el?.getAttribute("data-demo-face") ?? null;
    }).catch(() => null);
    matrix.demoFaceOn = demoFace === "true" || demoFace === null;

    report.authStep = await ensureShellReady(page);
    await page.waitForTimeout(500);
    matrix.shellReady = (
      await visible(page, "private-trust-home")
      || await visible(page, "auth-door-shell-ready")
    );
    steps["2_unlock_shell"] = matrix.shellReady
      ? `Pass · ${report.authStep}`
      : `Fail · ${report.authStep}`;

    if (matrix.shellReady) {
      const listOrEmpty = (
        await visible(page, "conversation-list")
        || await visible(page, "empty-thread")
        || await visible(page, "pt-shell-layout")
        || await visible(page, "private-trust-home")
      );
      steps["3_list_or_empty"] = listOrEmpty ? "Pass" : "Partial";

      matrix.productDoors = await visible(page, "product-doors");
      const trustTab = page.getByTestId("product-door-tab-trust");
      if (await trustTab.count()) {
        await trustTab.click().catch(() => undefined);
        await page.waitForTimeout(400);
      }
      matrix.trustDoor = await visible(page, "trust-door");
      steps["4_trust"] = matrix.trustDoor ? "Pass" : "Fail";

      const settingsTab = page.getByTestId("product-door-tab-settings");
      if (await settingsTab.count()) {
        await settingsTab.click().catch(() => undefined);
        await page.waitForTimeout(400);
      }
      matrix.settingsDoor = (
        await visible(page, "settings-door")
        || await visible(page, "product-door-panel-settings")
      );
      steps["5_settings"] = matrix.settingsDoor ? "Pass" : "Fail";

      matrix.labSoakVisible = await page.evaluate(() => {
        const nodes = Array.from(document.querySelectorAll('[data-lab-soak-panel="true"]'));
        return nodes.some((n) => {
          const style = window.getComputedStyle(n);
          return style.display !== "none" && style.visibility !== "hidden";
        });
      }).catch(() => false);
    }

    const coreOk = (
      matrix.nsisShaMatch
      && matrix.cdpAttach
      && matrix.shellReady
      && matrix.trustDoor
      && matrix.settingsDoor
    );
    report.verdict = coreOk ? "Landed" : "Partial";
    report.reason = coreOk
      ? "Tagged NSIS SHA match · release-exe CDP · unlock/create → shell · Trust + Settings · marketing Pass false"
      : "Tagged identity or shell/doors incomplete — see steps/matrix";
  } catch (err) {
    report.verdict = "Blocked";
    report.reason = String(err?.message ?? err);
  } finally {
    if (browser) {
      await browser.close().catch(() => undefined);
    }
    if (child && child.pid) {
      try {
        process.kill(child.pid);
      } catch {
        /* ignore */
      }
    }
  }

  writeReport(report);
  console.log(JSON.stringify(report, null, 2));
  process.exitCode = report.verdict === "Landed" ? 0 : 2;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
