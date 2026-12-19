"use client";

import Link from "next/link";
import { useState } from "react";
import { ALL_SHORTS } from "@/data/shorts";
import { recOf, useNuggets } from "@/lib/nuggets-progress";

/** Dashboard banner: how many Nuggets are new or due for review. */
export default function NuggetsBanner() {
  const { state } = useNuggets();
  const [now] = useState(() => Date.now());
  const fresh = ALL_SHORTS.filter((s) => !recOf(state, s.id).seen).length;
  const due = ALL_SHORTS.filter((s) => { const a = recOf(state, s.id).again; return a && a.due <= now; }).length;
  return (
    <Link href="/nuggets" className="ng-banner">
      <span className="ng-banner-mark" aria-hidden="true">◆</span>
      <span className="ng-banner-text"><b>Nuggets</b><span>{fresh} new{due ? ` · ${due} back for review` : ""} · short, sourced pieces from your courses</span></span>
      <span className="ng-banner-go">Watch →</span>
    </Link>
  );
}
