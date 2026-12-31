import { describe, expect, it } from "vitest";
import {
  compareJoinedListRows,
  nextJoinedListSort,
} from "./joined-list-sort";

describe("joined-list-sort (R103)", () => {
  const a = { name: "Alpha", joinedAtUnixMs: 10 };
  const b = { name: "Zulu", joinedAtUnixMs: 30 };

  it("compares name-asc", () => {
    expect(compareJoinedListRows(a, b, "name-asc")).toBeLessThan(0);
  });

  it("compares newest", () => {
    expect(compareJoinedListRows(a, b, "newest")).toBeGreaterThan(0);
  });

  it("cycles sort modes", () => {
    expect(nextJoinedListSort("name-asc")).toBe("name-desc");
    expect(nextJoinedListSort("oldest")).toBe("name-asc");
  });
});
