import { notFound } from "next/navigation";
import { mindsetModules, getMindsetModule } from "@/data/podcasts/curriculum";
import Player from "@/components/track/Player";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return mindsetModules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const mod = getMindsetModule(slug);
  return { title: mod ? `${mod.title} — Mindset` : "Mindset" };
}

export default async function MindsetModulePage({ params }: PageProps) {
  const { slug } = await params;
  const mod = getMindsetModule(slug);
  if (!mod) notFound();
  return <Player trackId="mindset" slug={mod.slug} />;
}
