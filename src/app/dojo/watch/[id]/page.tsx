import { Suspense } from "react";
import { notFound } from "next/navigation";
import DojoWatch from "@/components/dojo/DojoWatch";

export default async function DojoWatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) notFound();
  return <Suspense><DojoWatch key={id} id={id} /></Suspense>;
}
