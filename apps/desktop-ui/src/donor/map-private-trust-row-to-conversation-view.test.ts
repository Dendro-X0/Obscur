/**
 * U1 — map PrivateTrust row → ConversationRowView props.
 */
import { describe, expect, it, vi } from "vitest";
import { mapPrivateTrustRowToConversationViewProps } from "./map-private-trust-row-to-conversation-view";

describe("mapPrivateTrustRowToConversationViewProps", () => {
  it("maps remaster row fields without inventing domain owners", () => {
    const onSelect = vi.fn();
    const props = mapPrivateTrustRowToConversationViewProps({
      row: {
        id: "c1",
        peerLabel: "Alice",
        preview: "hello",
        updatedAtUnixMs: 100,
        unreadCount: 2,
      },
      selectedId: "c1",
      onSelect,
      pinned: true,
      density: "compact",
      metaTime: "1m",
    });
    expect(props.id).toBe("c1");
    expect(props.label).toBe("Alice");
    expect(props.preview).toBe("hello");
    expect(props.selected).toBe(true);
    expect(props.unreadCount).toBe(2);
    expect(props.pinned).toBe(true);
    expect(props.density).toBe("compact");
    expect(props.metaTime).toBe("1m");
    props.onSelect("c1");
    expect(onSelect).toHaveBeenCalledWith("c1");
  });
});
