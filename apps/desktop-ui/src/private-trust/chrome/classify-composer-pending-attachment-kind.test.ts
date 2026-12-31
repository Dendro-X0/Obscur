import { describe, expect, it } from "vitest";
import { classifyComposerPendingAttachmentKind } from "./classify-composer-pending-attachment-kind";

describe("classifyComposerPendingAttachmentKind", () => {
  it("classifies mime-first image/video/audio · else file", () => {
    expect(classifyComposerPendingAttachmentKind({
      mimeType: "image/png",
      fileName: "x.bin",
    })).toBe("image");
    expect(classifyComposerPendingAttachmentKind({
      mimeType: "video/mp4",
      fileName: "clip.mp4",
    })).toBe("video");
    expect(classifyComposerPendingAttachmentKind({
      mimeType: "audio/mpeg",
      fileName: "track.mp3",
    })).toBe("audio");
    expect(classifyComposerPendingAttachmentKind({
      mimeType: "application/pdf",
      fileName: "doc.pdf",
    })).toBe("file");
  });

  it("falls back to fileName extension when mime empty", () => {
    expect(classifyComposerPendingAttachmentKind({
      mimeType: "",
      fileName: "photo.JPEG",
    })).toBe("image");
    expect(classifyComposerPendingAttachmentKind({
      mimeType: null,
      fileName: "movie.WebM",
    })).toBe("video");
    expect(classifyComposerPendingAttachmentKind({
      fileName: "note.txt",
    })).toBe("file");
  });

  it("never invents voice_note kind", () => {
    const kind = classifyComposerPendingAttachmentKind({
      mimeType: "audio/webm",
      fileName: "voice-note.webm",
    });
    expect(kind).toBe("audio");
    expect(kind).not.toBe("voice_note" as typeof kind);
  });
});
