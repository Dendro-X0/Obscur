/**
 * Discovery search run — abortable local orchestrator (people + messages).
 * DR1 may enrich vanity/pubkey faces from relays · ≠ remote directory Pass · ≠ Soft L3 invent.
 */

import type { DiscoverySearchPluginId } from "../discovery-search-engine-wave1";
import { resolveRemasterNostrRelayUrls } from "../private-trust/remaster-nostr-relay-urls";
import type { MessageSearchHit, MessageSearchPorts } from "../search/message-search-ports";
import type { TrustEdgeRow, TrustPorts } from "../trust/ports";
import { queryDiscoveryRelayFace } from "./discovery-relay-face-dr1";
import {
  discoveryPeopleResolveStatus,
  resolveDiscoveryPeopleQuery,
  type DiscoveryPeopleResolve,
} from "./discovery-people-resolve";

export type DiscoveryQueryKind = "empty" | "share_token" | "vanity" | "text";

export type DiscoveryEdgeMatch = Readonly<{
  edge: TrustEdgeRow;
  score: number;
  matchedOn: "exact" | "label" | "pubkey";
}>;

export type DiscoverySearchPluginError = Readonly<{
  plugin: DiscoverySearchPluginId | "trust";
  message: string;
}>;

export type DiscoverySearchRunRequest = Readonly<{
  query: string;
  plugins: ReadonlyArray<DiscoverySearchPluginId>;
  trustPorts?: TrustPorts | null;
  messageSearchPorts?: MessageSearchPorts | null;
  signal?: AbortSignal;
  storage?: Storage;
  messageLimit?: number;
  /** Active profile — enables same-device friend-code → pubkey Add contact. */
  activeProfileId?: string;
  /** DR1 — relay URLs for friend-code / kind-0 face enrich (defaults from Settings residue). */
  relayUrls?: ReadonlyArray<string>;
  /** When false, skip DR1 relay enrich (L1 / offline tests). Default true. */
  allowRelayFaceEnrich?: boolean;
  /** Injected DR1 query (tests). */
  queryRelayFace?: typeof queryDiscoveryRelayFace;
}>;

export type DiscoverySearchRunResult = Readonly<{
  query: string;
  queryKind: DiscoveryQueryKind;
  people: DiscoveryPeopleResolve;
  exactPubkey: string | null;
  edges: ReadonlyArray<TrustEdgeRow>;
  edgeMatches: ReadonlyArray<DiscoveryEdgeMatch>;
  hits: ReadonlyArray<MessageSearchHit>;
  errors: ReadonlyArray<DiscoverySearchPluginError>;
  status: string;
}>;

const throwIfAborted = (signal?: AbortSignal): void => {
  if (signal?.aborted) {
    throw new DOMException("Discovery search aborted", "AbortError");
  }
};

export const classifyDiscoveryQueryKind = (
  raw: string,
  people: DiscoveryPeopleResolve,
): DiscoveryQueryKind => {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "empty";
  }
  if (people.kind === "pubkey") {
    return "share_token";
  }
  if (people.kind === "vanity_unresolved" || people.kind === "local_friend_code") {
    return "vanity";
  }
  return "text";
};

export const matchTrustEdges = (
  edges: ReadonlyArray<TrustEdgeRow>,
  query: string,
  exactPubkey: string | null,
): ReadonlyArray<DiscoveryEdgeMatch> => {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return [];
  }
  const matches: DiscoveryEdgeMatch[] = [];
  for (const edge of edges) {
    const pubkey = edge.peerPubkey.trim().toLowerCase();
    if (!pubkey) {
      continue;
    }
    if (exactPubkey && pubkey === exactPubkey) {
      matches.push({ edge, score: 100, matchedOn: "exact" });
      continue;
    }
    const label = (edge.displayLabel ?? "").trim().toLowerCase();
    if (label.length > 0 && label.includes(needle)) {
      matches.push({
        edge,
        score: 80 + Math.min(15, needle.length),
        matchedOn: "label",
      });
      continue;
    }
    if (needle.length >= 4 && pubkey.includes(needle)) {
      matches.push({
        edge,
        score: 50 + Math.min(20, needle.length),
        matchedOn: "pubkey",
      });
    }
  }
  return matches.sort((left, right) => {
    if (right.score !== left.score) {
      return right.score - left.score;
    }
    return left.edge.peerPubkey.localeCompare(right.edge.peerPubkey);
  });
};

const buildStatus = (params: Readonly<{
  people: DiscoveryPeopleResolve;
  edgeMatches: ReadonlyArray<DiscoveryEdgeMatch>;
  hits: ReadonlyArray<MessageSearchHit>;
  errors: ReadonlyArray<DiscoverySearchPluginError>;
}>): string => {
  const peopleStatus = discoveryPeopleResolveStatus(params.people);
  if (peopleStatus) {
    return peopleStatus;
  }
  if (params.edgeMatches.length > 0) {
    return `${params.edgeMatches.length} local contact match(es) · on-device CRM · remote directory Pass not claimed`;
  }
  if (params.hits.length > 0) {
    return `${params.hits.length} local hit(s) · ≠ contacts · plugin marketplace Pass not claimed`;
  }
  if (params.errors.length > 0) {
    return params.errors[0]!.message;
  }
  return "No local match · paste OB2 / OB3 / contact card / hex · vanity may enrich via relays · remote directory Pass not claimed";
};

export const runDiscoverySearch = async (
  request: DiscoverySearchRunRequest,
): Promise<DiscoverySearchRunResult> => {
  const query = request.query.trim();
  const pluginSet = new Set(request.plugins);
  const wantPeople = pluginSet.has("people");
  const wantMessages = pluginSet.has("messages") || pluginSet.has("communities");

  throwIfAborted(request.signal);

  let people = wantPeople
    ? resolveDiscoveryPeopleQuery(query, request.storage, {
      activeProfileId: request.activeProfileId,
    })
    : { kind: "none" as const };

  const errors: DiscoverySearchPluginError[] = [];
  let edges: ReadonlyArray<TrustEdgeRow> = [];

  let formerLabelHits: ReadonlyArray<TrustEdgeRow> = [];

  if (wantPeople && request.trustPorts) {
    try {
      throwIfAborted(request.signal);
      edges = await request.trustPorts.listEdges();
      throwIfAborted(request.signal);
      // Leave residue: friend-code / label still maps to a known pubkey → re-add path.
      if (
        people.kind === "vanity_unresolved"
        && request.trustPorts.resolvePeerByLabel
      ) {
        const former = await request.trustPorts.resolvePeerByLabel(people.friendCode);
        const peer = (former?.peerPubkey ?? "").trim().toLowerCase();
        if (peer.length >= 8) {
          people = {
            kind: "pubkey",
            pubkey: peer,
            via: "legacy_code",
            label: people.friendCode,
            ...(former?.avatarUrl ? { avatarUrl: former.avatarUrl } : {}),
          };
        }
      }
      // Display-name / partial label — incl. removed peers filtered out of listEdges.
      if (request.trustPorts.findPeersByLabelQuery && query.trim().length >= 2) {
        formerLabelHits = await request.trustPorts.findPeersByLabelQuery(query);
        throwIfAborted(request.signal);
        if (people.kind === "vanity_unresolved" || people.kind === "none") {
          const needle = query.trim().toLowerCase();
          const exactFormer = formerLabelHits.find((row) => (
            (row.displayLabel ?? "").trim().toLowerCase() === needle
            && row.peerPubkey.trim().length >= 8
          ));
          if (exactFormer) {
            const peer = exactFormer.peerPubkey.trim().toLowerCase();
            people = {
              kind: "pubkey",
              pubkey: peer,
              via: "legacy_code",
              label: exactFormer.displayLabel ?? query.trim(),
              ...(exactFormer.avatarUrl ? { avatarUrl: exactFormer.avatarUrl } : {}),
            };
          }
        }
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        throw error;
      }
      edges = [];
      formerLabelHits = [];
      errors.push({
        plugin: "trust",
        message: error instanceof Error ? error.message : "Trust edges unavailable",
      });
    }
  }

  // DR1 — relay friend-code alias + kind-0 face when local vanity miss, or enrich thin pubkey faces.
  if (
    wantPeople
    && request.allowRelayFaceEnrich !== false
    && (
      people.kind === "vanity_unresolved"
      || (
        people.kind === "pubkey"
        && !(people.label ?? "").trim()
        && !(people.avatarUrl ?? "").trim()
      )
    )
  ) {
    try {
      throwIfAborted(request.signal);
      const profileId = (request.activeProfileId ?? "").trim() || "default";
      const relayUrls = request.relayUrls ?? resolveRemasterNostrRelayUrls(profileId);
      const queryFace = request.queryRelayFace ?? queryDiscoveryRelayFace;
      const hit = await queryFace({
        friendCode: people.kind === "vanity_unresolved" ? people.friendCode : null,
        pubkey: people.kind === "pubkey" ? people.pubkey : null,
        relayUrls,
        signal: request.signal,
      });
      throwIfAborted(request.signal);
      if (hit?.pubkey) {
        const label = (hit.displayName || hit.username || hit.friendCode || "").trim();
        people = {
          kind: "pubkey",
          pubkey: hit.pubkey,
          via: "relay_face",
          ...(label ? { label } : (people.kind === "pubkey" && people.label
            ? { label: people.label }
            : {})),
          ...(hit.avatarUrl
            ? { avatarUrl: hit.avatarUrl }
            : (people.kind === "pubkey" && people.avatarUrl
              ? { avatarUrl: people.avatarUrl }
              : {})),
        };
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        throw error;
      }
      errors.push({
        plugin: "people",
        message: error instanceof Error ? error.message : "Relay face lookup unavailable",
      });
    }
  }

  const exactPubkey = people.kind === "pubkey" ? people.pubkey : null;
  const queryKind = classifyDiscoveryQueryKind(query, people);

  const edgeMatches = wantPeople
    ? (() => {
      const active = matchTrustEdges(edges, query, exactPubkey);
      const seen = new Set(active.map((row) => row.edge.peerPubkey.toLowerCase()));
      const formerMatches: DiscoveryEdgeMatch[] = [];
      for (const row of formerLabelHits) {
        const peer = row.peerPubkey.trim().toLowerCase();
        if (!peer || seen.has(peer)) {
          continue;
        }
        // Only surface Leave/unblock residue — active edges already matched above.
        if (row.state !== "removed" && row.state !== "none") {
          continue;
        }
        seen.add(peer);
        formerMatches.push({
          edge: row,
          score: 70 + Math.min(15, query.trim().length),
          matchedOn: "label",
        });
      }
      return [...active, ...formerMatches].sort((left, right) => {
        if (right.score !== left.score) {
          return right.score - left.score;
        }
        return left.edge.peerPubkey.localeCompare(right.edge.peerPubkey);
      });
    })()
    : [];

  let hits: ReadonlyArray<MessageSearchHit> = [];
  const skipMessagesForToken = queryKind === "share_token" || queryKind === "vanity";
  if (wantMessages && request.messageSearchPorts && !skipMessagesForToken) {
    try {
      throwIfAborted(request.signal);
      hits = await request.messageSearchPorts.search(query, request.messageLimit);
      throwIfAborted(request.signal);
      if (!pluginSet.has("communities") && pluginSet.has("messages")) {
        hits = hits.filter((hit) => hit.source !== "group");
      } else if (pluginSet.has("communities") && !pluginSet.has("messages")) {
        hits = hits.filter((hit) => hit.source === "group");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        throw error;
      }
      hits = [];
      errors.push({
        plugin: pluginSet.has("communities") && !pluginSet.has("messages")
          ? "communities"
          : "messages",
        message: error instanceof Error ? error.message : "Message search unavailable",
      });
    }
  }

  return {
    query,
    queryKind,
    people,
    exactPubkey,
    edges,
    edgeMatches,
    hits,
    errors,
    status: buildStatus({ people, edgeMatches, hits, errors }),
  };
};
