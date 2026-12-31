import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ComposerVoiceNoteSurface } from "./ComposerVoiceNoteSurface";

describe("ComposerVoiceNoteSurface", () => {
  it("renders mic start control idle", () => {
    const html = renderToStaticMarkup(
      createElement(ComposerVoiceNoteSurface, {
        onCaptured: () => undefined,
      }),
    );
    expect(html).toContain("data-u9-donor=\"true\"");
    expect(html).toContain("data-testid=\"composer-voice-note\"");
    expect(html).toContain("data-testid=\"composer-voice-note-start\"");
    expect(html).toContain("data-recording=\"false\"");
  });
});
