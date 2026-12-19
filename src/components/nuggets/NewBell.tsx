"use client";

import Link from "next/link";
import { useState } from "react";
import { ALL_SHORTS, isNewItem } from "@/data/shorts";
import { recOf, useNuggets } from "@/lib/nuggets-progress";

/** Bell with a count of new, unseen updates in Nuggets (like a subscription bell). */
export function useNewCount() {
  const { state } = useNuggets();
  const [now] = useState(() => Date.now());
  return ALL_SHORTS.filter((s) => isNewItem(s, now) && !recOf(state, s.id).seen).length;
}

export default function NewBell({ className = "" }: { className?: string }) {
  const n = useNewCount();
  return (
    <Link href="/nuggets?f=new" className={`ng-bell ${className}`} aria-label={n ? `${n} new in Nuggets` : "Nuggets: nothing new"} title={n ? `${n} new in Nuggets` : "Nothing new in Nuggets"}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0" /></svg>
      {n > 0 && <span className="ng-bell-n">{n > 9 ? "9+" : n}</span>}
    </Link>
  );
}
