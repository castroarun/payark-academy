import AskClaude from "@/components/ask/AskClaude";
import PageMarks from "@/components/ask/PageMarks";

/** Video course pages: full width, own top bar. Font, styles and light/dark come from the root layout. Ask Claude and page highlights on every page. */
export default function TrackLayout({ children }: { children: React.ReactNode }) {
  return <div className="llm">{children}<AskClaude course="healthspan" /><PageMarks course="healthspan" /></div>;
}
