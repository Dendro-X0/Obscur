import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_REMASTER_NOTIFICATION_PREFERENCES,
  parseRemasterNotificationPreferences,
  readRemasterNotificationPreferences,
  writeRemasterNotificationPreferences,
} from "./notification-preferences";

const PROFILE = "ga8b-notify-prefs";

describe("notification-preferences · GA8b", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
      dispatchEvent: vi.fn(),
    });
  });

  it("defaults and round-trips enable + dm channel", () => {
    expect(parseRemasterNotificationPreferences(undefined)).toEqual(
      DEFAULT_REMASTER_NOTIFICATION_PREFERENCES,
    );
    expect(readRemasterNotificationPreferences(PROFILE).enabled).toBe(false);
    writeRemasterNotificationPreferences(PROFILE, {
      enabled: true,
      channels: { dmMessages: false, mentions: true, systemAlerts: false },
    });
    const next = readRemasterNotificationPreferences(PROFILE);
    expect(next.enabled).toBe(true);
    expect(next.channels.dmMessages).toBe(false);
    expect(next.channels.mentions).toBe(true);
    expect(next.channels.systemAlerts).toBe(false);
  });
});
