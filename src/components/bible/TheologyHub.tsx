"use client";

import Link from "next/link";
import { SiteTopBar } from "@/components/site/SiteParts";
import BibleCard from "@/components/bible/BibleCard";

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
          <p className="muted" style={{ maxWidth: 760 }}>Studying Scripture in depth: the text, its setting, its words and how it connects to the rest of the Bible. Starting with Ecclesiastes.</p>
        </div>
        <div className="courses"><BibleCard /></div>
      </main>
    </>
  );
}
