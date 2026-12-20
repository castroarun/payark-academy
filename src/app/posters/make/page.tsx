import PosterMake from "@/components/posters/PosterMake";

export default async function MakePage({ searchParams }: { searchParams: Promise<{ from?: string; ask?: string }> }) {
  const sp = await searchParams;
  return <PosterMake key={sp.from ?? "new"} from={sp.from} ask={sp.ask?.slice(0, 2000)} />;
}
