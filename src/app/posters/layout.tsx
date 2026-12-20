import "../dojo/dojo.css";
import "./posters.css";
import { SiteTopBar } from "@/components/site/SiteParts";

export const metadata = { title: "Posters — PayArk Academy" };

export default function PostersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteTopBar />
      <div className="dj ps">{children}</div>
    </>
  );
}
