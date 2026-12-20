import "./dojo.css";
import type { Metadata } from "next";
import { SiteTopBar } from "@/components/site/SiteParts";

// DojoTV has its own home-screen app: "Add to Home screen" on any DojoTV page gives a DojoTV icon that
// opens /dojo (Bytes is one tap inside). The rest of PayArk keeps src/app/manifest.ts.
export const metadata: Metadata = {
  title: "DojoTV",
  manifest: "/dojotv.webmanifest",
  appleWebApp: { capable: true, title: "DojoTV", statusBarStyle: "black" },
};

export default function DojoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteTopBar />
      <div className="dj">{children}</div>
    </>
  );
}
