import { describe, expect, it } from "vitest";
import {
  parseSoftL3MeshL2Artifact,
  readSoftL3MeshL2ArtifactFromWindow,
  SOFT_L3_MESH_L2_WINDOW_KEY,
} from "./soft-l3-mesh-l2-window";

describe("soft-l3-mesh-l2-window (R19)", () => {
  it("parses mesh artifact · rejects junk", () => {
    expect(parseSoftL3MeshL2Artifact(null)).toBeNull();
    expect(parseSoftL3MeshL2Artifact({
      verdict: "Pass",
      dualDeviceSoftL3L2Pass: true,
      softL3FixedClaimable: false,
    })).toEqual({
      verdict: "Pass",
      dualDeviceSoftL3L2Pass: true,
      softL3FixedClaimable: false,
    });
  });

  it("reads injected target without inventing Fixed", () => {
    const target = {
      [SOFT_L3_MESH_L2_WINDOW_KEY]: {
        verdict: "Pass",
        dualDeviceSoftL3L2Pass: true,
        softL3FixedClaimable: false,
      },
    } as unknown as Window;
    const artifact = readSoftL3MeshL2ArtifactFromWindow(target);
    expect(artifact?.dualDeviceSoftL3L2Pass).toBe(true);
    expect(artifact?.softL3FixedClaimable).toBe(false);
    expect(readSoftL3MeshL2ArtifactFromWindow(null)).toBeNull();
  });
});
