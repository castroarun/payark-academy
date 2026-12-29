"use client";

import Link from "next/link";
import { SiteTopBar } from "@/components/site/SiteParts";
import BibleCard from "@/components/bible/BibleCard";
import YearCard from "@/components/bible/YearCard";

/** Theology section: one home for faith study. Starts with Bible Study. */
export default function TheologyHub() {
  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/">← All courses</Link></nav>
        <div className="stack" style={{ gap: 6 }}>
          <span className="label">Section</span>
          <h1>Theology</h1>
          <p className="muted" style={{ maxWidth: 760 }}>Studying Scripture in depth: the text, its setting, its words and how it connects to the rest of the Bible. Book studies (Acts, Ecclesiastes) and a daily devotion podcast.</p>
        </div>
        <Link href="/bible/year" className="card pad bb-dayrow" style={{ gridTemplateColumns: "auto 1fr auto", alignItems: "center" }}>
          <span style={{ fontSize: 22 }}>📖</span>
          <span><b>Bible in a Year</b><span className="muted"> · the whole Bible in 365 days, each day a study and a Mira-and-Joel episode</span></span>
          <span className="faint">open →</span>
        </Link>
        <Link href="/bible/devotions" className="card pad bb-dayrow" style={{ gridTemplateColumns: "auto 1fr auto", alignItems: "center" }}>
          <span style={{ fontSize: 22 }}>🎧</span>
          <span><b>Daily devotions</b><span className="muted"> · Coffee with God: one podcast per day’s passage</span></span>
          <span className="faint">open →</span>
        </Link>
        <div className="courses"><YearCard /><BibleCard /></div>
      </main>
    </>
  );
}
