"use client";

import Link from "next/link";
import { useDojo } from "@/lib/dojo";
import { DojoMark } from "./bits";

/** Dashboard banner for DojoTV (the top menu is hidden on a phone). */
export default function DojoBanner() {
  const { state } = useDojo();
  const going = Object.values(state.videos).filter((v) => v.status === "progress").length;
  return (
    <Link href="/dojo" className="ng-banner" style={{ background: "linear-gradient(110deg, #0f0f0f, #262626)" }}>
      <span aria-hidden="true" style={{ display: "grid" }}><DojoMark size={30} /></span>
      <span className="ng-banner-text"><b>DojoTV</b><span>Your own YouTube: {state.channels.length} channels you follow{going ? ` · ${going} to continue` : ""} · notes, Ask Claude, no feed</span></span>
      <span className="ng-banner-go" style={{ color: "#fca5a5" }}>Open →</span>
    </Link>
  );
}
