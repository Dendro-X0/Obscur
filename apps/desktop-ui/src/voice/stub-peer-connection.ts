/**
 * R5b — linked RTCPeerConnection stubs for Node/loopback hitch tests.
 * Cross-fires ontrack when remote description is applied.
 */

type StubPc = RTCPeerConnection & {
  __tracks: MediaStreamTrack[];
  __peer: StubPc | null;
};

export const createLinkedPeerConnectionPair = (): Readonly<{
  host: () => RTCPeerConnection;
  joiner: () => RTCPeerConnection;
}> => {
  let hostPc: StubPc | null = null;
  let joinerPc: StubPc | null = null;

  const make = (side: "host" | "joiner"): StubPc => {
    const pc = {
      __tracks: [] as MediaStreamTrack[],
      __peer: null as StubPc | null,
      ontrack: null as ((ev: RTCTrackEvent) => void) | null,
      onicecandidate: null as ((ev: RTCPeerConnectionIceEvent) => void) | null,
      addTrack(this: StubPc, track: MediaStreamTrack) {
        this.__tracks.push(track);
        return {} as RTCRtpSender;
      },
      async createOffer() {
        return { type: "offer", sdp: `lab-offer-${side}` } as RTCSessionDescriptionInit;
      },
      async createAnswer() {
        return { type: "answer", sdp: `lab-answer-${side}` } as RTCSessionDescriptionInit;
      },
      async setLocalDescription(_desc?: RTCSessionDescriptionInit) {
        return;
      },
      async setRemoteDescription(this: StubPc, desc: RTCSessionDescriptionInit) {
        const peer = this.__peer;
        if (!peer) {
          return;
        }
        // Pull peer's local tracks into this PC's ontrack (loopback hitch).
        for (const track of peer.__tracks) {
          this.ontrack?.({ track } as RTCTrackEvent);
        }
        void desc;
      },
      async addIceCandidate() {
        return;
      },
      close() {
        return;
      },
    } as StubPc;

    if (side === "host") {
      hostPc = pc;
      if (joinerPc) {
        pc.__peer = joinerPc;
        joinerPc.__peer = pc;
      }
    } else {
      joinerPc = pc;
      if (hostPc) {
        pc.__peer = hostPc;
        hostPc.__peer = pc;
      }
    }
    return pc;
  };

  return {
    host: () => make("host"),
    joiner: () => make("joiner"),
  };
};
