#!/usr/bin/env node
/**
 * Native dual_profile Gate B scaffold — sync.friend-face (UNPAID).
 *
 * Contract (falsifiable, when paid):
 *   Peer A (profile default) publishes friend-code device claim + face
 *   Peer B (profile-2) lookupFriendCodeDeviceClaim / Discovery resolve
 *   sees pubkey/displayName without Soft CDP as discovery.
 *
 * Today: fail-closed unpaid. Lab vitest Gate B stays on harness/sync.friend-face.mjs.
 * ≠ Soft L3 Fixed · ≠ readyForNativeOnlineSync invent · ≠ directory Pass · ≠ gaClaimable
 *
 * Studio: capability sync.friend-face.native · mode dual_profile · adapter must be native
 * when this harness actually proves two-end remaster bus (Tauri events / dual windows).
 */
const peer = (process.env.OBSCUR_HLV_PEER || process.env.HLV_PEER_ROLE || "").trim();
const dataDir = (process.env.HLV_PEER_DATA_DIR || "").trim();

const payload = {
	pass: false,
	adapter: "native",
	labOnly: false,
	failureClass: "unwired",
	peers: 2,
	mode: "dual_profile",
	citeAsOnlineSync: false,
	assertions: [
		{
			id: "native_dual_profile_unpaid",
			pass: false,
			detail: [
				"sync.friend-face.native unpaid — author two-end remaster device-claim bus prove",
				`OBSCUR_HLV_PEER=${peer || "—"}`,
				`HLV_PEER_DATA_DIR=${dataDir || "—"}`,
				"Do not invent Soft CDP / lab vitest as native online",
			].join(" · "),
		},
	],
	nextTasks: [
		"Implement dual_profile native bus prove (Tauri emit/listen across profiles) — CDP-free HLV",
		"Then logic_hlv_run { capabilityId: \"sync.friend-face.native\" }",
		"lab readyForFe ≠ readyForNativeOnlineSync until this harness passes",
	],
	doesNotProve: [
		"Soft L3 Fixed",
		"Obscur Fixed",
		"readyForNativeOnlineSync from unpaid scaffold",
		"directory Pass",
		"gaClaimable",
	],
};

console.log(JSON.stringify(payload));
process.exit(1);
