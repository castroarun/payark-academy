import PosterRevise from "@/components/posters/PosterRevise";

export default async function RevisePage({ searchParams }: { searchParams: Promise<{ only?: string; all?: string }> }) {
  const sp = await searchParams;
  return <PosterRevise key={`${sp.only ?? ""}${sp.all ?? ""}`} only={sp.only} all={sp.all === "1"} />;
}
