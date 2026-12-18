import AskClaude from "@/components/ask/AskClaude";
import PageMarks from "@/components/ask/PageMarks";

/** Mindset course pages (video player, own top bar), with Ask Claude and page highlights. */
export default function MindsetLayout({ children }: { children: React.ReactNode }) {
  return <div className="llm">{children}<AskClaude course="mindset" /><PageMarks course="mindset" /></div>;
}
