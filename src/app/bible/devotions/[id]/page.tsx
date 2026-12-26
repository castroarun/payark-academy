import { notFound } from "next/navigation";
import Devotion from "@/components/bible/Devotion";
import { DEVOTIONS, devotionById } from "@/data/bible/devotions";

export function generateStaticParams() {
  return DEVOTIONS.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const d = devotionById((await params).id);
  return d ? { title: `${d.title} — Daily devotions` } : {};
}

export default async function DevotionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!devotionById(id)) notFound();
  return <Devotion id={id} />;
}
