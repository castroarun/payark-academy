import PosterDetail from "@/components/posters/PosterDetail";

export default async function PosterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PosterDetail id={id} />;
}
