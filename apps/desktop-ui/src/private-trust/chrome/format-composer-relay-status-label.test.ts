import { describe, expect, it } from "vitest";
import { formatComposerRelayStatusLabel } from "./format-composer-relay-status-label";

describe("formatComposerRelayStatusLabel", () => {
  it("marks dial unproven when openCount is null · ≠ delivered", () => {
    expect(formatComposerRelayStatusLabel({
      configuredCount: 2,
      openCount: null,
    })).toEqual({
      label: "2 relays configured · dial unproven · ≠ delivered",
      tone: "unknown",
    });
    expect(formatComposerRelayStatusLabel({
      configuredCount: 0,
      openCount: null,
    })).toEqual({
      label: "No relays configured · dial unpaid",
      tone: "unknown",
    });
  });

  it("online when openCount > 0 · offline dial unpaid when 0", () => {
    expect(formatComposerRelayStatusLabel({
      configuredCount: 3,
      openCount: 2,
    })).toEqual({
      label: "Connected · 2/3 relays",
      tone: "online",
    });
    expect(formatComposerRelayStatusLabel({
      configuredCount: 3,
      openCount: 0,
    })).toEqual({
      label: "0/3 relays active · dial unpaid · ≠ delivered",
      tone: "offline",
    });
  });
});

