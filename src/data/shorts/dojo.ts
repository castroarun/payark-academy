import { readDojo } from "@/lib/dojo";
import type { ClipShort } from "./types";

// Moments Arun saved in DojoTV (Save moment / Revisit later) as one-minute Bytes:
// 10 s before the moment to 50 s after it, played by the YouTube player. Read from
// payark-dojo-v1 when the Bytes feed starts.
export function dojoShorts(): ClipShort[] {
  if (typeof window === "undefined") return [];
  return readDojo().moments.filter((m) => m.kind !== "check").map((m) => ({
    id: `dojo-${m.id}`,
    kind: "clip",
    topic: "dojo",
    group: `dojo-${m.vid}`,
    title: m.text || m.title || "A moment you saved",
    from: m.channel || "DojoTV",
    href: `/dojo/watch/${m.vid}?t=${m.at}`,
    youtubeId: m.vid,
    start: Math.max(0, m.at - 10),
    end: m.at + 50,
    show: m.channel || "DojoTV",
    why: m.kind === "revisit" ? `You marked this to revisit, from "${m.title}"` : `A moment you saved in DojoTV, from "${m.title}"`,
  }));
}
