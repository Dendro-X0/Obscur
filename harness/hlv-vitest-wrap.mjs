#!/usr/bin/env node
/**
 * HLV Gate B helper — run curated vitest files headless (no CDP).
 * Adapter honesty: lab unless HLV_ADAPTER overrides.
 * ≠ Soft L3 Fixed · ≠ readyForNativeOnlineSync · ≠ gaClaimable
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const capabilityId = (process.env.HLV_CAPABILITY_ID || "unknown").trim();
const adapter = (process.env.HLV_ADAPTER || "lab").trim();
const files = (process.env.HLV_VITEST_FILES || "")
  .split(/[,;\s]+/)
  .map((s) => s.trim())
  .filter(Boolean);

if (files.length === 0) {
  const payload = {
    pass: false,
    adapter,
    failureClass: "unwired",
    capabilityId,
    assertions: [{ id: "files", pass: false, detail: "HLV_VITEST_FILES empty" }],
  };
  console.log(JSON.stringify(payload));
  process.exit(1);
}

const args = ["exec", "vitest", "run", "--reporter=dot", ...files];
const result = spawnSync("pnpm", args, {
  cwd: path.join(repoRoot, "apps", "desktop-ui"),
  encoding: "utf8",
  shell: true,
  env: { ...process.env, CI: "1" },
  timeout: Number(process.env.HLV_TIMEOUT_MS || 120_000),
});

const pass = result.status === 0;
const detail = [
  `exit=${result.status}`,
  (result.stderr || "").slice(-800),
  (result.stdout || "").slice(-800),
].filter(Boolean).join("\n");

const peerRole = (process.env.OBSCUR_HLV_PEER || process.env.HLV_PEER_ROLE || "").trim();
const dualProfileEnv = peerRole === "both" || Boolean(process.env.HLV_PEER_DATA_DIR);

const payload = {
  pass,
  adapter,
  labOnly: adapter === "lab",
  failureClass: pass ? undefined : "assert",
  peers: 2,
  mode: dualProfileEnv ? "dual_profile" : "single",
  assertions: [
    {
      id: "vitest_gate_b",
      pass,
      detail: pass
        ? `vitest green · ${files.join(", ")} · adapter=${adapter}${dualProfileEnv ? " · dual_profile env" : ""}`
        : detail.slice(0, 1200),
    },
  ],
  citeAsOnlineSync: false,
  /** Named cut 2026-12-23 — flag false; native two-end HLV still unpaid. */
  remasterTrustCrmUsesLabResidual: false,
};

console.log(JSON.stringify(payload));
process.exit(pass ? 0 : 1);
