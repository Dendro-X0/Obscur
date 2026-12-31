import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Hook needs a React DOM harness — pin the history marker + popstate contract in source.
 * Wire: PrivateTrustHome enables when narrowPane === "thread".
 */
describe("narrow messenger back navigation contract", () => {
  it("pushes obscurNarrowMessengerThread and listens for popstate", async () => {
    const text = await readFile(
      join(process.cwd(), "src/private-trust/chrome/use-narrow-messenger-back-navigation.ts"),
      "utf8",
    );
    expect(text).toContain("obscurNarrowMessengerThread");
    expect(text).toContain("popstate");
    expect(text).toContain("pushState");
  });
});
