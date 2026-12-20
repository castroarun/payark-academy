import { Suspense } from "react";
import DojoHistory from "@/components/dojo/DojoHistory";

export const metadata = { title: "DojoTV history" };

export default function DojoHistoryPage() {
  return <Suspense><DojoHistory /></Suspense>;
}
