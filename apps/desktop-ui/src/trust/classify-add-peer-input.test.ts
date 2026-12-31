import { describe, expect, it } from "vitest";
import {
  addPeerHonestyCopy,
  addPeerPathChipLabel,
  classifyAddPeerInput,
} from "./classify-add-peer-input";
import { encodeFriendCodeV3 } from "./qr-scan-wave-d";
import {
  buildShareContactCard,
  encodeContactCard,
  encodeFriendCodeV2,
} from "./share-contact-wave-b";

describe("classifyAddPeerInput · Wave A + Wave B resolve", () => {
  it("classifies empty · sealed · lifecycle · hex", () => {
    expect(classifyAddPeerInput("").kind).toBe("empty");
    expect(classifyAddPeerInput("  ").kind).toBe("empty");

    expect(classifyAddPeerInput("obscur.trust.invite.v1:{\"v\":1}").kind).toBe("sealed");
    expect(classifyAddPeerInput("obscur.trust.lifecycle.v1:{}").kind).toBe("lifecycle");

    const hex = "a".repeat(64);
    const classified = classifyAddPeerInput(`0x${hex.toUpperCase()}`);
    expect(classified.kind).toBe("hex");
    expect(classified.peerPubkey).toBe(hex);
  });

  it("resolves Wave B OB2 + contact card into hex", () => {
    const pubkey = "e".repeat(64);
    const ob2 = encodeFriendCodeV2({ pubkey });
    const ob2Classified = classifyAddPeerInput(ob2);
    expect(ob2Classified.kind).toBe("hex");
    expect(ob2Classified.peerPubkey).toBe(pubkey);
    expect(ob2Classified.pathChip).toBe("ob2");
    expect(addPeerPathChipLabel(ob2Classified)).toBe("OB2 code");

    const card = encodeContactCard(buildShareContactCard({
      pubkey,
      label: "Ada",
      avatarUrl: "https://example.com/a.png",
      nowUnixMs: Date.now(),
      ttlMs: 60_000 * 5,
    }));
    const cardClassified = classifyAddPeerInput(card);
    expect(cardClassified.kind).toBe("hex");
    expect(cardClassified.peerPubkey).toBe(pubkey);
    expect(cardClassified.pathChip).toBe("card");
    expect(cardClassified.peerLabel).toBe("Ada");
    expect(cardClassified.peerAvatarUrl).toBe("https://example.com/a.png");
  });

  it("resolves valid OB3 and defers expired / vanity", () => {
    const pubkey = "2".repeat(64);
    const ob3 = encodeFriendCodeV3({
      pubkey,
      nowUnixMs: Date.now(),
      ttlMs: 60_000,
    });
    const classified = classifyAddPeerInput(ob3);
    expect(classified.kind).toBe("hex");
    expect(classified.peerPubkey).toBe(pubkey);
    expect(classified.pathChip).toBe("ob3");
    expect(addPeerPathChipLabel(classified)).toBe("OB3 pairing");

    expect(classifyAddPeerInput("OB2-abc-FFFF").kind).toBe("deferred");
    expect(classifyAddPeerInput("OB2-abc-FFFF").deferredHint).toBe("ob2");
    expect(classifyAddPeerInput("OB3-abc-FFFF").deferredHint).toBe("ob3");
    expect(classifyAddPeerInput("obscur-card:xyz").deferredHint).toBe("card");
    expect(classifyAddPeerInput("OBSCUR-Z8V4YD").deferredHint).toBe("vanity");
    expect(classifyAddPeerInput("npub1abc").pathChip).toBe("npub");
  });

  it("unknown gets honesty · path chips labeled", () => {
    const unknown = classifyAddPeerInput("hello chat");
    expect(unknown.kind).toBe("unknown");
    expect(addPeerHonestyCopy(unknown)).toMatch(/Unrecognized paste/);
    expect(addPeerPathChipLabel(classifyAddPeerInput("obscur.trust.invite.v1:x"))).toBe(
      "Sealed invite",
    );
  });
});
