import { Suspense } from "react";
import DojoHistory from "@/components/dojo/DojoHistory";

export const metadata = { title: "DojoTV history — PayArk Academy" };

export default function DojoHistoryPage() {
  return <Suspense><DojoHistory /></Suspense>;
}
