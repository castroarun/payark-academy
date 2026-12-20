"use client";

import { usePathname } from "next/navigation";
import { SiteTopBar } from "@/components/site/SiteParts";
import { PLAYER_BASE_PATHS } from "@/data/tracks";
import AskClaude from "@/components/ask/AskClaude";
import PageMarks from "@/components/ask/PageMarks";
import { askCourseFor } from "@/lib/ask-notes";

/**
 * Every page gets the shared look (.llm, styles in src/app/llm/llm.css).
 * - Video courses: their own full-width layout and top bar (src/app/llm/layout.tsx).
 * - Dashboard, Payments overview, Practice, Research Lab and Bloodwork: draw their own top bar.
 * - Everything else (Payments lessons, quiz, sign-in): the site top bar and a
 *   centred column. "legacy" re-points the older pages' colours to the new palette.
 */
export default function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (PLAYER_BASE_PATHS.some((b) => pathname === b || pathname.startsWith(`${b}/`))) return <>{children}</>;
  // Health courses: "Ask Claude" and page highlights on every page. (Podcast Lab and
  // Longevity are video courses and add them in their own layout files.)
  // Dojo: the watch page has Ask Claude built into its right column, so no floating button there.
  // Posters draw their own top bar; "New poster with Claude" has its own chat.
  if (pathname.startsWith("/dojo/watch/")) return <div className="llm">{children}</div>;
  const ask = askCourseFor(pathname);
  if (ask) return <div className="llm">{children}<AskClaude course={ask} /><PageMarks course={ask} /></div>;
  if (pathname === "/" || pathname === "/curriculum" || pathname === "/practice" || pathname.startsWith("/practice/") || pathname === "/health" || pathname === "/theology" || pathname === "/bytes" || pathname === "/posters" || pathname.startsWith("/posters/") || pathname === "/research" || pathname.startsWith("/research/") || pathname === "/notes" || pathname === "/bloodwork" || pathname.startsWith("/bloodwork/")) return <div className="llm">{children}</div>;
  return (
    <div className="llm legacy">
      <SiteTopBar />
      <main className="legacy-main">{children}</main>
    </div>
  );
}
