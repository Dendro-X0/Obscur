import { beforeEach, describe, expect, it, vi } from "vitest";
import { copyMessagePlaintext } from "./copy-message-plaintext";

describe("copyMessagePlaintext (R66)", () => {
  beforeEach(() => {
    vi.stubGlobal("navigator", {
      clipboard: {
        writeText: vi.fn(async () => undefined),
      },
    });
  });

  it("writes non-empty text via clipboard API", async () => {
    await expect(copyMessagePlaintext("hello")).resolves.toBe(true);
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("hello");
  });

  it("refuses empty plaintext", async () => {
    await expect(copyMessagePlaintext("")).resolves.toBe(false);
    expect(navigator.clipboard.writeText).not.toHaveBeenCalled();
  });
});
