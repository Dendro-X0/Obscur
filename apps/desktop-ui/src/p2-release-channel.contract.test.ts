import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  P2_RELEASE_CHANNEL_ASK_ENV,
  P2_RELEASE_CHANNEL_DISCIPLINE_CLAIMABLE,
  P2_RELEASE_CHANNEL_LAST_PUBLISHED_TAG,
  P2_RELEASE_CHANNEL_LAW,
  P2_RELEASE_CHANNEL_NAMED_ASK,
  P2_RELEASE_CHANNEL_NEXT_CUT,
  P2_RELEASE_CHANNEL_NEXT_CUT_PUBLISHED,
  P2_RELEASE_CHANNEL_PROOF_GATE,
  P2_RELEASE_CHANNEL_PUBLISH_INVENT,
  P2_RELEASE_CHANNEL_SEQUENCE,
  P2_RELEASE_CHANNEL_SOFT_INVENT,
  P2_RELEASE_CHANNEL_SOFT_L3_FIXED_INVENT,
  P2_RELEASE_CHANNEL_TIP,
  P2_RELEASE_CHANNEL_VERSION_JSON,
} from "./p2-release-channel";

const root = resolve(import.meta.dirname, "../../..");

describe("P2.1 · remaster release channel", () => {
  it("honesty · sequence · pins match version.json · docs present", () => {
    expect(P2_RELEASE_CHANNEL_NAMED_ASK).toBe("P2.1 release channel");
    expect(P2_RELEASE_CHANNEL_SOFT_INVENT).toBe(false);
    expect(P2_RELEASE_CHANNEL_SOFT_L3_FIXED_INVENT).toBe(false);
    expect(P2_RELEASE_CHANNEL_PUBLISH_INVENT).toBe(false);
    expect(P2_RELEASE_CHANNEL_ASK_ENV).toBe(false);
    expect(P2_RELEASE_CHANNEL_DISCIPLINE_CLAIMABLE).toBe(true);
    expect(P2_RELEASE_CHANNEL_NEXT_CUT_PUBLISHED).toBe(false);
    expect(P2_RELEASE_CHANNEL_PROOF_GATE).toBe("verify:p2-release-channel");
    expect(P2_RELEASE_CHANNEL_SEQUENCE[0]).toBe("named_cut_ask");
    expect(P2_RELEASE_CHANNEL_SEQUENCE).toContain("freshness_green");
    expect(P2_RELEASE_CHANNEL_SEQUENCE).toContain("desktop_package");

    const version = JSON.parse(
      readFileSync(resolve(root, P2_RELEASE_CHANNEL_VERSION_JSON), "utf8"),
    ) as Readonly<{ releaseTag?: string; channel?: string; version?: string }>;
    expect(version.releaseTag).toBe(P2_RELEASE_CHANNEL_LAST_PUBLISHED_TAG);
    expect(version.channel).toBe("ga");
    expect(version.version).toBe("2.0.0");
    expect(P2_RELEASE_CHANNEL_LAST_PUBLISHED_TAG).toBe("2.0.0");

    const law = readFileSync(resolve(root, P2_RELEASE_CHANNEL_LAW), "utf8");
    expect(law).toContain("Remaster release channel");
    expect(law).toContain("Soft invent");

    const next = readFileSync(resolve(root, P2_RELEASE_CHANNEL_NEXT_CUT), "utf8");
    expect(next).toContain("Unpaid");
    expect(next).toContain("named cut ask");

    const tip = readFileSync(resolve(root, P2_RELEASE_CHANNEL_TIP), "utf8");
    expect(tip).toContain("P2.1");
    expect(tip).toContain("Soft invent false");
  });
});
