import type { MetadataRoute } from "next"
import { SITE_NAME } from "@/lib/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} – Smart Parking App`,
    short_name: SITE_NAME,
    description:
      "Find nearby parking on a live map, reserve a slot, pay securely, and enter with a QR code.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    lang: "en-IN",
    categories: ["travel", "navigation", "utilities"],
    icons: [
      { src: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/apple-icon-180.png", sizes: "180x180", type: "image/png" },
    ],
  }
}
