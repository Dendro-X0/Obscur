import { describe, expect, it } from "vitest";
import {
  formatInviteOutcomeStatus,
  formatSaveOnlyOutcomeStatus,
} from "./format-invite-outcome-status";

describe("formatInviteOutcomeStatus (WS1)", () => {
  it("stamps waiting-for-Accept when carrier accepted", () => {
    expect(formatInviteOutcomeStatus("accepted", "Alice")).toContain(
      "Invitation sent · waiting for Accept",
    );
  });

  it("stamps Saved on this device only for local_only / failed / undefined", () => {
    expect(formatInviteOutcomeStatus("local_only", "Bob")).toContain(
      "Saved on this device only",
    );
    expect(formatInviteOutcomeStatus("failed", "Bob")).toContain(
      "Saved on this device only",
    );
    expect(formatInviteOutcomeStatus(undefined, "Bob")).toContain(
      "Saved on this device only",
    );
  });

  it("Save-only path never invents Invitation sent", () => {
    const line = formatSaveOnlyOutcomeStatus("Carol");
    expect(line).toContain("Saved on this device only");
    expect(line).not.toContain("Invitation sent");
  });
});
