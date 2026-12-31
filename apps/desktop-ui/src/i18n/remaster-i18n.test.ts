import { describe, expect, it } from "vitest";
import {
  isRemasterLocale,
  remasterDocumentLang,
  REMASTER_LOCALES,
  settingsGroupLabelKey,
  settingsSectionLabelKey,
  translateRemaster,
} from "./remaster-i18n";

describe("remaster-i18n", () => {
  it("accepts pre-V2 locale codes including cn", () => {
    expect(REMASTER_LOCALES).toEqual(["en", "cn", "es", "fr", "de"]);
    expect(isRemasterLocale("cn")).toBe(true);
    expect(isRemasterLocale("zh")).toBe(false);
    expect(remasterDocumentLang("cn")).toBe("zh-Hans");
  });

  it("falls back to en for missing keys", () => {
    expect(translateRemaster("en", "settings.data.title")).toBe("Data");
    expect(translateRemaster("cn", "settings.data.title")).toBe("数据");
    expect(translateRemaster("de", "settings.tabs.privacy")).toBe("Datenschutz");
    expect(translateRemaster("fr", "settings.data.wipe.submit")).toContain("Supprimer");
    expect(translateRemaster("es", "missing.key.that.does.not.exist")).toBe(
      "missing.key.that.does.not.exist",
    );
  });

  it("maps settings section ids to template keys", () => {
    expect(settingsSectionLabelKey("private-home")).toBe("settings.tabs.home");
    expect(settingsSectionLabelKey("data")).toBe("settings.tabs.data");
    expect(settingsGroupLabelKey("device")).toBe("settings.groups.device");
  });
});
