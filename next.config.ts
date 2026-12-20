import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // Nuggets was renamed Bytes on 20 Dec 2026: old links and bookmarks still work (query strings are kept).
  async redirects() {
    return [{ source: "/nuggets", destination: "/bytes", permanent: false }];
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
