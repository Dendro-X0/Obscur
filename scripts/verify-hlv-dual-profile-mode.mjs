#!/usr/bin/env node
/** Obscur HLV-S42 — peers≥2 capabilities declare harness.mode dual_profile. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const capsRoot = path.join(root, ".codactrl", "capabilities");

function fail(msg) {
	console.error(`[verify:hlv-dual-profile-mode] FAIL ${msg}`);
	process.exit(1);
}

if (!fs.existsSync(capsRoot)) fail("missing .codactrl/capabilities");

const ids = fs
	.readdirSync(capsRoot, { withFileTypes: true })
	.filter((d) => d.isDirectory())
	.map((d) => d.name);

let checked = 0;
for (const id of ids) {
	const capPath = path.join(capsRoot, id, "capability.json");
	if (!fs.existsSync(capPath)) continue;
	const cap = JSON.parse(fs.readFileSync(capPath, "utf8"));
	const peers = Number(cap.peers ?? 1);
	if (peers < 2) continue;
	checked += 1;
	const mode = String(cap.harness?.mode ?? "single")
		.trim()
		.toLowerCase()
		.replace(/-/g, "_");
	if (mode !== "dual_profile" && mode !== "dual_process") {
		fail(`${id}: peers=${peers} requires harness.mode dual_profile|dual_process (got ${mode})`);
	}
}

const nativeCap = path.join(
	capsRoot,
	"sync.friend-face.native",
	"capability.json",
);
if (!fs.existsSync(nativeCap)) {
	fail("missing sync.friend-face.native capability scaffold");
}
const nativeHarness = path.join(root, "harness", "sync.friend-face.native.mjs");
if (!fs.existsSync(nativeHarness)) {
	fail("missing harness/sync.friend-face.native.mjs");
}

console.log(
	`[verify:hlv-dual-profile-mode] PASS checked=${checked} · native scaffold present · Soft L3 / nativeOnline stay Partial`,
);
