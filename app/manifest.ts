import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Ringwise", short_name: "Ringwise", start_url: "/", display: "browser", background_color: "#000000", theme_color: "#000000", icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }] };
}
