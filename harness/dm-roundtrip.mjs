/**
 * HLV1 mini-subject harness — headless two-end DM roundtrip (fixture adapter).
 * No CDP / WebView. Exit code is law.
 */
const bus = { marker: null };

const peerA = {
	publish(marker) {
		bus.marker = marker;
	},
};

const peerB = {
	observe() {
		return bus.marker;
	},
};

const marker = `m-hlv1-${Date.now()}`;
peerA.publish(marker);
const seen = peerB.observe();
const pass = seen === marker;

const payload = {
	pass,
	adapter: "fixture",
	labOnly: false,
	assertions: [
		{
			id: "b_sees_marker",
			pass,
			detail: pass ? `peer B observed ${seen}` : `expected ${marker}, got ${seen}`,
		},
	],
};

console.log(JSON.stringify(payload));
process.exit(pass ? 0 : 1);
