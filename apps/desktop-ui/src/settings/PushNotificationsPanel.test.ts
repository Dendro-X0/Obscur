import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { createLabProductSignalsPorts } from "../product-signals";
import { PushNotificationsPanel } from "./PushNotificationsPanel";

describe("PushNotificationsPanel", () => {
  it("renders register/clear surface without copy chrome", () => {
    const html = renderToStaticMarkup(
      createElement(PushNotificationsPanel, {
        ports: createLabProductSignalsPorts(),
      }),
    );
    expect(html).toContain("data-testid=\"settings-push-notifications\"");
    expect(html).toContain("data-testid=\"settings-push-register\"");
    expect(html).toContain("data-testid=\"settings-push-clear\"");
    expect(html).toContain("push delivery Pass not claimed");
    expect(html).not.toContain("copy-copy");
  });
});
