import { describe, expect, it, vi } from "vitest";
import {
  scrollGroupThreadMessageIntoView,
  scrollMessageIntoView,
} from "./scroll-message-into-view";

describe("scrollMessageIntoView", () => {
  it("returns false when messageId empty or missing", () => {
    const root = {
      querySelector: vi.fn(() => null),
    } as unknown as ParentNode;
    expect(scrollMessageIntoView({ messageId: "  ", root })).toBe(false);
    expect(scrollMessageIntoView({ messageId: "missing", root })).toBe(false);
  });

  it("scrolls matching message bubble into view", () => {
    const el = {
      scrollIntoView: vi.fn(),
    };
    const root = {
      querySelector: vi.fn((selector: string) => {
        expect(selector).toContain('data-message-id="msg-1"');
        return el;
      }),
    } as unknown as ParentNode;

    expect(scrollMessageIntoView({
      messageId: "msg-1",
      root,
      behavior: "auto",
      block: "nearest",
    })).toBe(true);
    expect(el.scrollIntoView).toHaveBeenCalledWith({
      block: "nearest",
      behavior: "auto",
    });
  });
});

describe("scrollGroupThreadMessageIntoView", () => {
  it("scrolls matching groups thread row by event id", () => {
    const el = {
      scrollIntoView: vi.fn(),
    };
    const root = {
      querySelector: vi.fn((selector: string) => {
        expect(selector).toContain('data-testid="groups-thread-message"');
        expect(selector).toContain('data-event-id="evt-9"');
        return el;
      }),
    } as unknown as ParentNode;

    expect(scrollGroupThreadMessageIntoView({
      eventId: "evt-9",
      root,
      behavior: "auto",
    })).toBe(true);
    expect(el.scrollIntoView).toHaveBeenCalled();
  });
});
