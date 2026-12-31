import { describe, expect, it } from "vitest";
import {
  isPlaceholderPeerLabel,
  resolveNarrowThreadTitle,
} from "./resolve-narrow-thread-title";

describe("resolveNarrowThreadTitle", () => {
  it("detects placeholders", () => {
    expect(isPlaceholderPeerLabel("")).toBe(true);
    expect(isPlaceholderPeerLabel("Unknown contact")).toBe(true);
    expect(isPlaceholderPeerLabel("Alice")).toBe(false);
  });

  it("prefers real label then short id", () => {
    expect(
      resolveNarrowThreadTitle({
        peerLabel: "Alice",
        peerId: "abcdef0123456789",
      }),
    ).toBe("Alice");
    expect(
      resolveNarrowThreadTitle({
        peerLabel: "Direct message",
        peerId: "abcdef0123456789",
      }),
    ).toBe("abcdef01…");
    expect(
      resolveNarrowThreadTitle({
        peerLabel: null,
        peerId: null,
      }),
    ).toBe("Direct message");
  });
});
