import { notFound } from "next/navigation";
import { podcastModules, getPodcastModule } from "@/data/podcasts/curriculum";
import Player from "@/components/track/Player";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return podcastModules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const mod = getPodcastModule(slug);
  return {
    title: mod ? `${mod.title} — Podcast Lab` : "Podcast Lab",
  };
}

export default async function PodcastsModulePage({ params }: PageProps) {
  const { slug } = await params;
  const mod = getPodcastModule(slug);
  if (!mod) notFound();
  return <Player trackId="podcasts" slug={mod.slug} />;
}
