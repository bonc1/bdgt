import type { MetadataRoute } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "bdgt — Private Economy & Budget",
    short_name: "bdgt",
    description:
      "Follow up your monthly private economy, recurring bills, and shared household budget.",
    start_url: `${basePath}/`,
    display: "standalone",
    background_color: "#f4f4f2",
    theme_color: "#f4f4f2",
    orientation: "portrait",
    icons: [
      {
        src: `${basePath}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
