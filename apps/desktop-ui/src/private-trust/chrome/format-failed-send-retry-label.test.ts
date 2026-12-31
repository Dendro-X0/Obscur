import { describe, expect, it } from "vitest";
import {
  FAILED_SEND_RETRY_LABEL,
  formatFailedSendRetryLabel,
} from "./format-failed-send-retry-label";

describe("formatFailedSendRetryLabel", () => {
  it("returns Retry only for failed", () => {
    expect(formatFailedSendRetryLabel("failed")).toBe(FAILED_SEND_RETRY_LABEL);
    expect(formatFailedSendRetryLabel("accepted")).toBe("");
    expect(formatFailedSendRetryLabel("pending")).toBe("");
    expect(formatFailedSendRetryLabel(null)).toBe("");
    expect(formatFailedSendRetryLabel(undefined)).toBe("");
  });
});
