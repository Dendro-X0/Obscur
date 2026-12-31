import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GroupsMembershipPanel } from "./GroupsMembershipPanel";

describe("GroupsMembershipPanel · GA9b", () => {
  it("renders roster · invite · empty · honesty", () => {
    const empty = renderToStaticMarkup(
      createElement(GroupsMembershipPanel, {
        members: [],
        visibleMembers: [],
        membersFilter: "",
        invitePubkey: "",
        busy: false,
        membersError: null,
        onMembersFilterChange: () => undefined,
        onClearMembersFilter: () => undefined,
        onInvitePubkeyChange: () => undefined,
        onRefreshMembers: () => undefined,
        onInvite: () => undefined,
        onRemoveMember: () => undefined,
      }),
    );
    expect(empty).toContain("data-testid=\"groups-members\"");
    expect(empty).toContain("data-testid=\"groups-invite-form\"");
    expect(empty).toContain("data-testid=\"groups-members-empty\"");
    expect(empty).toContain("multiparty sync Pass not claimed");
    expect(empty).toContain("data-obscur-visual=\"ga9b\"");

    const filled = renderToStaticMarkup(
      createElement(GroupsMembershipPanel, {
        members: [{
          groupId: "g1",
          memberPubkey: "abcdef0123456789peerpeerpeer",
          role: "invited",
          addedAtUnixMs: 1,
        }],
        visibleMembers: [{
          groupId: "g1",
          memberPubkey: "abcdef0123456789peerpeerpeer",
          role: "invited",
          addedAtUnixMs: 1,
        }],
        membersFilter: "",
        invitePubkey: "",
        busy: false,
        membersError: null,
        onMembersFilterChange: () => undefined,
        onClearMembersFilter: () => undefined,
        onInvitePubkeyChange: () => undefined,
        onRefreshMembers: () => undefined,
        onInvite: () => undefined,
        onRemoveMember: () => undefined,
      }),
    );
    expect(filled).toContain("data-testid=\"groups-members-list\"");
    expect(filled).toContain("data-testid=\"groups-member-remove\"");
    expect(filled).toContain("Invited");
  });
});
