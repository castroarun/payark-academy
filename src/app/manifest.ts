import type { MetadataRoute } from "next";

// Lets PayArk Academy be added to the phone's home screen. Once added, YouTube's
// Share menu lists it: a shared video opens DojoTV's "Add to DojoTV" dialog
// (Arun, 20 Dec 2026: "if I'm watching something in YouTube… add that to our channel").
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PayArk Academy",
    short_name: "PayArk",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0b0f1a",
    icons: [
      { src: "/app-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/app-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    share_target: {
      action: "/dojo",
      method: "GET",
      params: { title: "addtitle", text: "addtext", url: "add" },
    },
  } as MetadataRoute.Manifest;
}
