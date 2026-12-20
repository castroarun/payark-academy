import "./dojo.css";
import { SiteTopBar } from "@/components/site/SiteParts";

export const metadata = { title: "DojoTV — PayArk Academy" };

export default function DojoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteTopBar />
      <div className="dj">{children}</div>
    </>
  );
}
