import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SantoGe Technologies",
    short_name: "SantoGe",
    description:
      "Web applications, custom software, and AI systems designed and built with engineering precision.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAF7",
    theme_color: "#E01E1E",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  }
}
