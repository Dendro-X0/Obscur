import { describe, expect, it } from "vitest";
import {
  buildContactCardDeepLink,
  buildShareContactCard,
  decodeContactCardToken,
  decodeFriendCodeV2,
  encodeContactCard,
  encodeFriendCodeV2,
  resolveShareTokenToPubkey,
  shareContactWaveBInternals,
} from "./share-contact-wave-b";

describe("share-contact-wave-b", () => {
  it("builds durable card + deep link", () => {
    const card = buildShareContactCard({
      pubkey: "A".repeat(64),
      relays: [" wss://relay.example ", "wss://relay.example"],
      label: " Alice ",
      nowUnixMs: 1000,
      ttlMs: 60_000,
    });
    expect(card.pubkey).toBe("a".repeat(64));
    expect(card.relays).toEqual(["wss://relay.example"]);
    expect(card.label).toBe("Alice");
    expect(card.expiresAt).toBe(61_000);

    const encoded = encodeContactCard(card);
    expect(encoded.startsWith("obscur-card:")).toBe(true);

    const deepLink = buildContactCardDeepLink(card);
    expect(deepLink.startsWith("obscur://contact?card=")).toBe(true);
  });

  it("encodes OB2 with checksum", () => {
    const ob2 = encodeFriendCodeV2({ pubkey: "b".repeat(64) });
    expect(ob2.startsWith("OB2-")).toBe(true);
    const parts = ob2.split("-");
    const body = parts.slice(1, -1).join("-");
    const check = parts[parts.length - 1];
    expect(check).toBe(shareContactWaveBInternals.checksum4(body));
  });

  it("round-trips OB2 and contact card tokens", () => {
    const pubkey = "c".repeat(64);
    const ob2 = encodeFriendCodeV2({ pubkey, relays: ["wss://r.example"] });
    const decodedOb2 = decodeFriendCodeV2(ob2);
    expect(decodedOb2.ok).toBe(true);
    if (decodedOb2.ok) {
      expect(decodedOb2.pubkey).toBe(pubkey);
      expect(decodedOb2.source).toBe("ob2");
    }

    const card = buildShareContactCard({
      pubkey,
      label: "C",
      nowUnixMs: Date.now(),
      ttlMs: 60_000 * 10,
    });
    const token = encodeContactCard(card);
    const decodedCard = decodeContactCardToken(token);
    expect(decodedCard.ok).toBe(true);
    if (decodedCard.ok) {
      expect(decodedCard.pubkey).toBe(pubkey);
      expect(decodedCard.source).toBe("card");
    }

    const deep = buildContactCardDeepLink(card);
    const fromDeep = resolveShareTokenToPubkey(deep);
    expect(fromDeep.ok).toBe(true);
    if (fromDeep.ok) {
      expect(fromDeep.pubkey).toBe(pubkey);
    }
  });

  it("rejects tampered OB2 checksum", () => {
    const ob2 = encodeFriendCodeV2({ pubkey: "d".repeat(64) });
    const tampered = `${ob2.slice(0, -1)}${ob2.endsWith("0") ? "1" : "0"}`;
    expect(decodeFriendCodeV2(tampered).ok).toBe(false);
  });
});
